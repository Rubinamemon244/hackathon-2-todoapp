# Data Model: Premium Frontend UI (Mock Data)

**Feature**: 005-frontend-premium-ui
**Date**: 2026-02-19
**Purpose**: Define data entities, validation rules, and state management for mock data implementation

---

## Core Entities

### Task

Represents a single todo item in the system.

**Fields**:
| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | number | Yes | Auto-increment, unique | Task identifier |
| `user_id` | string | Yes | UUID format (mock: "user-1") | Owner of the task |
| `title` | string | Yes | Min 3 chars, max 200 chars | Task title |
| `description` | string | No | Max 1000 chars | Optional details |
| `completed` | boolean | Yes | Default: false | Completion status |
| `created_at` | string | Yes | ISO 8601 datetime | Creation timestamp |
| `updated_at` | string | Yes | ISO 8601 datetime | Last update timestamp |

**Example**:
```json
{
  "id": 1,
  "user_id": "user-1",
  "title": "Complete frontend UI",
  "description": "Build beautiful premium UI with gradients and glassmorphism",
  "completed": false,
  "created_at": "2026-02-19T10:00:00Z",
  "updated_at": "2026-02-19T10:00:00Z"
}
```

**Validation Rules**:
- Title cannot be empty or whitespace-only
- Title max length: 200 characters
- Description max length: 1000 characters
- `user_id` must match current authenticated user (mock: always "user-1")
- `created_at` ≤ `updated_at`

**State Transitions**:
```
[Draft] --create--> [Pending] --toggle--> [Completed] --toggle--> [Pending]
[Pending/Completed] --edit--> [Pending/Completed] (preserves status)
[Pending/Completed] --delete--> [Removed]
```

---

### User (Simplified for Mock)

Represents an authenticated user session.

**Fields**:
| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | string | Yes | UUID format | User identifier |
| `name` | string | Yes | Min 2 chars, max 100 chars | Display name |
| `email` | string | Yes | Valid email format | Login credential |
| `avatar` | string | No | Valid URL | Profile picture placeholder |

**Example**:
```json
{
  "id": "user-1",
  "name": "Hackathon Judge",
  "email": "judge@hackathon.dev",
  "avatar": "/images/avatar-placeholder.png"
}
```

**Validation Rules**:
- Email must match regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Name cannot be empty
- Password (for mock signin): min 6 characters

---

### Theme

Represents user's visual theme preference.

**Fields**:
| Field | Type | Required | Values | Description |
|-------|------|----------|--------|-------------|
| `mode` | string | Yes | "dark" | "light" | Current theme mode |
| `persisted` | boolean | Yes | Default: true | Saved to localStorage |

**Example**:
```json
{
  "mode": "dark",
  "persisted": true
}
```

---

## Mock Data Sets

### Default Tasks (for empty state demo)

```typescript
const MOCK_TASKS: Task[] = [
  {
    id: 1,
    user_id: "user-1",
    title: "Design landing page",
    description: "Create stunning hero section with gradient background",
    completed: true,
    created_at: "2026-02-18T08:00:00Z",
    updated_at: "2026-02-18T12:00:00Z",
  },
  {
    id: 2,
    user_id: "user-1",
    title: "Implement glassmorphism cards",
    description: "Use backdrop-blur and semi-transparent backgrounds",
    completed: false,
    created_at: "2026-02-18T14:00:00Z",
    updated_at: "2026-02-18T14:00:00Z",
  },
  {
    id: 3,
    user_id: "user-1",
    title: "Add micro-animations",
    description: "Hover effects, button shines, checkmark animations",
    completed: false,
    created_at: "2026-02-19T09:00:00Z",
    updated_at: "2026-02-19T09:00:00Z",
  },
];
```

### Mock User Session

```typescript
const MOCK_USER: User = {
  id: "user-1",
  name: "Demo User",
  email: "demo@example.com",
  avatar: undefined,
};

const MOCK_AUTH_TOKEN = "mock-jwt-token-will-replace-with-real-better-auth";
```

---

## State Management

### TasksContext

**State**:
```typescript
interface TasksState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  filter: 'all' | 'pending' | 'completed';
  sortBy: 'created' | 'title';
}
```

**Actions**:
- `addTask(task: TaskCreateRequest)`: Add new task
- `updateTask(id: number, updates: TaskUpdateRequest)`: Update existing task
- `deleteTask(id: number)`: Remove task
- `toggleComplete(id: number)`: Toggle completed status
- `setFilter(filter: 'all' | 'pending' | 'completed')`: Set filter
- `setSortBy(sortBy: 'created' | 'title')`: Set sorting

**Persistence**: localStorage key `todoapp_tasks`

---

### AuthContext

**State**:
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}
```

**Actions**:
- `signin(email: string, password: string)`: Mock signin (always succeeds)
- `signup(name: string, email: string, password: string)`: Mock signup
- `signout()`: Clear session
- `checkAuth()`: Validate stored token on mount

**Persistence**: localStorage key `todoapp_session`

---

### ThemeContext

**State**:
```typescript
interface ThemeState {
  mode: 'dark' | 'light';
  toggle: () => void;
}
```

**Actions**:
- `toggle()`: Switch between dark and light
- `setMode(mode: 'dark' | 'light')`: Set specific mode

**Persistence**: localStorage key `todoapp_theme`

---

## API Interface (Mock)

**File**: `lib/api.ts`

```typescript
interface TaskAPI {
  // GET /api/tasks
  listTasks(params: { 
    status?: 'all' | 'pending' | 'completed';
    sort?: 'created' | 'title';
  }): Promise<TaskResponse[]>;
  
  // POST /api/tasks
  createTask(data: { 
    title: string; 
    description?: string;
  }): Promise<TaskResponse>;
  
  // GET /api/tasks/:id
  getTask(id: number): Promise<TaskResponse>;
  
  // PUT /api/tasks/:id
  updateTask(id: number, data: { 
    title?: string; 
    description?: string;
    completed?: boolean;
  }): Promise<TaskResponse>;
  
  // DELETE /api/tasks/:id
  deleteTask(id: number): Promise<void>;
  
  // PATCH /api/tasks/:id/complete
  toggleComplete(id: number): Promise<TaskResponse>;
}
```

**Mock Implementation Notes**:
- All methods return `Promise` to simulate async API calls
- Add 100-300ms artificial delay for realistic loading states
- Simulate errors randomly (1% chance) for testing error handling
- Filter/sort in-memory before returning

---

## TypeScript Type Definitions

**File**: `types/index.ts`

```typescript
export interface Task {
  id: number;
  user_id: string;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface TaskCreateInput {
  title: string;
  description?: string;
}

export interface TaskUpdateInput {
  title?: string;
  description?: string;
  completed?: boolean;
}

export interface AuthTokens {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
}

export interface APIError {
  status: number;
  message: string;
  code: string;
}
```

---

## Migration Path to Real Backend

When backend is ready, replace mock data with real API calls:

1. **Replace `lib/api.ts` mock implementation** with real `fetch()` calls
2. **Update Context providers** to use React Query instead of localStorage
3. **Add JWT handling** from Better Auth `jwtClient.token()`
4. **Remove mock user/session** - use real authentication
5. **Add error boundaries** for network failures
6. **Implement optimistic updates** for better UX

**Files to modify**:
- `lib/api.ts` - Replace mock with real fetch
- `lib/auth.ts` - Integrate Better Auth JWT client
- `hooks/useTasks.ts` - Add React Query
- `contexts/AuthContext.tsx` - Real token validation

**Files to keep**:
- `types/index.ts` - Types match API contract
- Component structure - No changes needed
- Styling - No changes needed
