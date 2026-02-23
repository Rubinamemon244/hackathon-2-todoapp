# Data Model: Task Management

**Feature**: 001-fastapi-backend  
**Date**: 2026-02-23  
**Database**: Neon Serverless PostgreSQL  
**ORM**: SQLModel

---

## Entities

### Task

Represents a single todo item belonging to a specific user.

**Fields**:
- `id` (int, primary key, auto-increment): Unique identifier for the task
- `user_id` (str, not null, indexed): Owner of the task (from JWT `sub` claim)
- `title` (str, max 200 chars, not null): Task title/summary
- `description` (str, max 1000 chars, nullable): Detailed task description
- `completed` (bool, default False): Completion status
- `created_at` (datetime, not null): When task was created (auto-set)
- `updated_at` (datetime, not null): When task was last modified (auto-updated)

**Relationships**:
- Belongs to: User (via user_id, but User table managed by Better Auth in frontend)
- No child entities

**Indexes**:
- `idx_tasks_user_id`: Accelerates user-specific queries
- `idx_tasks_completed`: Supports status filtering

**Constraints**:
- `user_id` NOT NULL (every task must have an owner)
- `title` NOT NULL and length > 0 (required field)
- `title` max 200 chars (validation in schema)
- `description` max 1000 chars (validation in schema)

---

## Validation Rules

### Task Creation
- `title`: Required, non-empty string, max 200 characters
- `description`: Optional, max 1000 characters if provided
- `user_id`: Automatically set from JWT `sub` claim (never from client)
- `completed`: Defaults to False
- `created_at`, `updated_at`: Auto-set to current UTC timestamp

### Task Update
- `title`: If provided, must be non-empty, max 200 chars
- `description`: If provided, max 1000 chars; can be set to null
- `completed`: Boolean if provided
- `updated_at`: Auto-updated to current UTC timestamp
- `user_id`: Never updateable (task ownership is immutable)

### Task Deletion
- Only task owner can delete
- Hard delete (permanent removal from database)
- No cascade effects (no child entities)

---

## State Transitions

### Task Lifecycle

```
[Created] ──────────────────────┐
   │                            │
   │ (user creates)             │
   ↓                            │
active (completed=False) ───────┤
   │                            │
   │ (user toggles complete)    │
   ↓                            │
completed (completed=True) ─────┘
   │
   │ (user toggles uncomplete)
   ↓
[Back to active]
```

**Transitions**:
- Create → active (default state)
- active → completed (via PATCH /complete or PUT with completed=true)
- completed → active (via PATCH /complete or PUT with completed=false)
- Any state → deleted (via DELETE endpoint)

**Invariants**:
- Task always has an owner (user_id never null)
- Task always has a title (never null or empty)
- Timestamps always reflect creation and last update

---

## SQLModel Definition

```python
from sqlmodel import SQLModel, Field, Index
from datetime import datetime
from typing import Optional

class Task(SQLModel, table=True):
    __tablename__ = "tasks"
    
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(..., index=True, max_length=255)
    title: str = Field(..., max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    __table_args__ = (
        Index("idx_tasks_user_id", "user_id"),
        Index("idx_tasks_completed", "completed"),
    )
```

---

## Database Schema (SQL)

```sql
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description VARCHAR(1000),
    completed BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_completed ON tasks(completed);
```

---

## Query Patterns

### List User's Tasks (with filtering and sorting)

```sql
-- All tasks for user
SELECT * FROM tasks 
WHERE user_id = :current_user_id 
ORDER BY created_at DESC;

-- Filter by completed status
SELECT * FROM tasks 
WHERE user_id = :current_user_id 
  AND completed = :is_completed 
ORDER BY created_at DESC;

-- Sort by title
SELECT * FROM tasks 
WHERE user_id = :current_user_id 
ORDER BY title ASC;
```

### Get Single Task (with ownership check)

```sql
SELECT * FROM tasks 
WHERE id = :task_id 
  AND user_id = :current_user_id;
```

### Create Task

```sql
INSERT INTO tasks (user_id, title, description, completed, created_at, updated_at)
VALUES (:user_id, :title, :description, FALSE, NOW(), NOW())
RETURNING *;
```

### Update Task

```sql
UPDATE tasks 
SET title = COALESCE(:title, title),
    description = COALESCE(:description, description),
    completed = COALESCE(:completed, completed),
    updated_at = NOW()
WHERE id = :task_id 
  AND user_id = :current_user_id
RETURNING *;
```

### Delete Task

```sql
DELETE FROM tasks 
WHERE id = :task_id 
  AND user_id = :current_user_id;
```

### Toggle Completion

```sql
UPDATE tasks 
SET completed = NOT completed,
    updated_at = NOW()
WHERE id = :task_id 
  AND user_id = :current_user_id
RETURNING *;
```

---

## User Isolation Enforcement

**Critical Security Requirement**: Every query MUST include `user_id` filter.

**Pattern**:
```sql
-- ✅ CORRECT: Always filter by user_id
SELECT * FROM tasks WHERE id = :id AND user_id = :current_user_id;

-- ❌ WRONG: Missing user_id filter (security vulnerability)
SELECT * FROM tasks WHERE id = :id;
```

**Implementation**:
- Extract `user_id` from JWT `sub` claim in `get_current_user()` dependency
- Pass `current_user_id` to all database queries
- Never trust client-provided user_id (always from JWT)
- Return 404 (not 403) when task not found or doesn't belong to user

---

**Data model complete. Ready for contract generation.**
