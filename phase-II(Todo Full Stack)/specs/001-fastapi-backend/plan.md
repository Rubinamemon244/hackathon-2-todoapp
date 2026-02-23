# Implementation Plan: FastAPI Backend

**Branch**: `001-fastapi-backend` | **Date**: 2026-02-23 | **Spec**: [spec.md](./spec.md)
**Input**: Backend Specification for Hackathon II Todo App - Phase II (Full Backend + Frontend Integration)

## Summary

Build a production-grade FastAPI backend that integrates with the existing Next.js frontend via Better Auth JWT tokens. The backend provides RESTful task management APIs with strict user isolation, Neon PostgreSQL persistence, and CORS configuration for localhost:3000. All endpoints extract user_id from JWT `sub` claim and enforce that users can only access their own tasks.

## Technical Context

**Language/Version**: Python 3.11+
**Primary Dependencies**: FastAPI, SQLModel, PyJWT, httpx, python-dotenv, uvicorn
**Storage**: Neon Serverless PostgreSQL via DATABASE_URL
**Testing**: Manual testing via curl/Postman, frontend integration tests
**Target Platform**: Docker container (port 8000), localhost development
**Project Type**: Backend API (monorepo with separate frontend)
**Performance Goals**: <500ms p95 response time, <200ms JWT verification
**Constraints**: Must work with existing frontend /lib/api.ts calls, Better Auth JWT format
**Scale/Scope**: Single developer, hackathon MVP, 6 endpoints

## Constitution Check

✅ **Multi-User Isolation**: All tasks include user_id from JWT, never from path
✅ **Auth Bridge**: JWKS verification with symmetric fallback
✅ **Persistence Required**: Neon PostgreSQL via SQLModel
✅ **Agentic Workflow**: Plan → Tasks → Implementation (one at a time)
✅ **REST API Design**: /api/ base path, Bearer token auth, proper error codes
✅ **Frontend-Backend Contract**: FastAPI + Next.js, exact endpoint paths match frontend expectations

## Project Structure

### Documentation (this feature)

```text
specs/001-fastapi-backend/
├── plan.md              # This file
├── research.md          # Phase 0 output - JWT verification patterns
├── data-model.md        # Phase 1 output - Task entity schema
├── quickstart.md        # Phase 1 output - Setup instructions
├── contracts/           # Phase 1 output - OpenAPI schema
└── tasks.md             # Phase 2 output (created by /sp.tasks)
```

### Source Code

```text
backend/
├── .env                 # Environment variables (not committed)
├── .env.example         # Template for environment variables
├── requirements.txt     # Python dependencies
├── CLAUDE.md           # Backend-specific guidelines
├── main.py             # FastAPI app entry point
├── models.py           # SQLModel database models
├── db.py               # Database session management
├── routes/
│   └── tasks.py        # Task CRUD endpoints
├── auth/
│   └── dependencies.py # JWT verification, get_current_user
├── schemas/
│   └── task.py         # Pydantic schemas for requests/responses
└── core/
    └── config.py       # Configuration from environment
```

**Structure Decision**: Single backend project structure (Option 1 from template) - backend API only, frontend exists separately in ../frontend

## Complexity Tracking

No constitution violations requiring justification. All technical choices align with constitution principles.

---

## Detailed Implementation Tasks

### Task 1: Project Structure & Environment Setup
- **Description**: Create backend directory structure and configure environment variables
- **Files**: 
  - `backend/.env` (create with exact values)
  - `backend/.env.example` (create template)
  - `backend/requirements.txt` (create with dependencies)
  - `backend/CLAUDE.md` (create backend guidelines)
- **Key elements**:
  - Dependencies: `fastapi`, `uvicorn[standard]`, `sqlmodel`, `psycopg2-binary`, `pyjwt`, `httpx`, `python-dotenv`, `pydantic-settings`
  - Environment: BETTER_AUTH_SECRET, BETTER_AUTH_URL, DATABASE_URL (exact values from spec)
- **Frontend connection**: None (setup only)
- **Test**: Verify .env loads correctly with python-dotenv
- **Complexity**: Easy

### Task 2: Configuration Module
- **Description**: Create centralized configuration loader using Pydantic Settings
- **Files**: 
  - `backend/core/__init__.py` (create)
  - `backend/core/config.py` (create)
- **Key elements**:
  - `Settings` class inheriting from `BaseSettings`
  - Load from .env file automatically
  - Expose: BETTER_AUTH_SECRET, BETTER_AUTH_URL, DATABASE_URL, CORS_ORIGINS
  - Type validation for all settings
- **Frontend connection**: None (internal)
- **Test**: Import settings and verify values load from .env
- **Complexity**: Easy

### Task 3: Database Session Setup
- **Description**: Configure async SQLAlchemy engine and session factory for Neon PostgreSQL
- **Files**:
  - `backend/db/__init__.py` (create)
  - `backend/db/session.py` (create)
- **Key elements**:
  - `create_async_engine()` with DATABASE_URL
  - `async_sessionmaker` for session creation
  - `get_db()` async generator for dependency injection
  - SSL mode enforcement from connection string
- **Frontend connection**: None (infrastructure)
- **Test**: Connect to Neon database and verify connection
- **Complexity**: Medium

### Task 4: Database Models
- **Description**: Define SQLModel entities for Task table with user isolation
- **Files**:
  - `backend/models/__init__.py` (create)
  - `backend/models/task.py` (create)
- **Key elements**:
  - `Task` class with: id (int, PK), user_id (str, indexed), title (str, max 200), description (str, max 1000, nullable), completed (bool, default False), created_at (datetime), updated_at (datetime)
  - Table configuration with indexes on user_id and completed
  - Automatic timestamp handling via `default_factory=datetime.utcnow`
- **Frontend connection**: Model fields match frontend Task type definition
- **Test**: Verify table creation in Neon database
- **Complexity**: Medium

### Task 5: Pydantic Schemas
- **Description**: Create request/response schemas for task operations
- **Files**:
  - `backend/schemas/__init__.py` (create)
  - `backend/schemas/task.py` (create)
- **Key elements**:
  - `TaskCreate`: title (required, str), description (optional, str)
  - `TaskUpdate`: title (optional), description (optional), completed (optional)
  - `TaskRead`: all Task fields including id, user_id, timestamps
  - Validation: title max length, description max length
- **Frontend connection**: Schema names and fields match frontend /lib/api.ts types
- **Test**: Validate sample request bodies against schemas
- **Complexity**: Easy

### Task 6: JWT Verification Core
- **Description**: Implement JWT verification with JWKS primary and symmetric fallback
- **Files**:
  - `backend/auth/__init__.py` (create)
  - `backend/auth/dependencies.py` (create - partial)
- **Key elements**:
  - `fetch_jwks()` async function to get keys from BETTER_AUTH_URL/.well-known/jwks.json
  - `verify_token_with_jwks()` using PyJWT with key rotation support
  - `verify_token_symmetric()` fallback using HS256 and BETTER_AUTH_SECRET
  - `decode_token()` unified function trying JWKS first, then fallback
  - Extract `sub` claim as user_id
- **Frontend connection**: Must verify tokens issued by frontend's Better Auth
- **Test**: Verify test JWT tokens decode correctly with sub claim extracted
- **Complexity**: Hard

### Task 7: Authentication Dependency
- **Description**: Create FastAPI dependency for extracting current user from JWT
- **Files**:
  - `backend/auth/dependencies.py` (complete)
- **Key elements**:
  - `HTTPBearer()` for Authorization header extraction
  - `get_current_user()` dependency: verify token, extract sub, raise 401/403
  - `HTTPException(status_code=401)` for invalid/missing tokens
  - Return user_id (str) for use in routes
- **Frontend connection**: Accepts Bearer tokens from frontend requests
- **Test**: Call with valid/invalid tokens, verify 401 on failure
- **Complexity**: Medium

### Task 8: CORS Middleware Configuration
- **Description**: Enable CORS for frontend origin with credentials support
- **Files**:
  - `backend/main.py` (partial - add middleware)
- **Key elements**:
  - `CORSMiddleware` from fastapi.middleware.cors
  - allow_origins=["http://localhost:3000"]
  - allow_credentials=True
  - allow_methods=["*"]
  - allow_headers=["*"]
- **Frontend connection**: Enables frontend fetch calls with cookies/credentials
- **Test**: Browser console test from localhost:3000, verify no CORS errors
- **Complexity**: Easy

### Task 9: FastAPI App Entry Point
- **Description**: Create main FastAPI application with startup events and health check
- **Files**:
  - `backend/main.py` (complete)
- **Key elements**:
  - `FastAPI()` app initialization with title, version
  - Include CORS middleware from Task 8
  - `@app.on_event("startup")`: create tables via `async with engine.begin()`
  - `@app.get("/health")`: return {"status": "healthy", "db": "connected"}
  - Include task routes router at /api
- **Frontend connection**: Health endpoint for frontend readiness checks
- **Test**: Run uvicorn, hit /health, verify 200 OK
- **Complexity**: Medium

### Task 10: GET /api/tasks Endpoint
- **Description**: Implement task list endpoint with filtering and sorting
- **Files**:
  - `backend/routes/__init__.py` (create)
  - `backend/routes/tasks.py` (create - partial)
- **Key elements**:
  - `@router.get("/tasks")` with query params: status (all|pending|completed), sort (created|title)
  - Dependency: `current_user_id: str = Depends(get_current_user)`, `db: AsyncSession = Depends(get_db)`
  - Query: SELECT * FROM tasks WHERE user_id = :current_user_id [AND completed = :status]
  - Sorting: ORDER BY created_at DESC or title ASC
  - Return: List[TaskRead]
- **Frontend connection**: Exact endpoint frontend /lib/api.ts calls for task list
- **Test**: curl with valid token, verify only user's tasks returned
- **Complexity**: Medium

### Task 11: POST /api/tasks Endpoint
- **Description**: Implement task creation endpoint
- **Files**:
  - `backend/routes/tasks.py` (add endpoint)
- **Key elements**:
  - `@router.post("/tasks", status_code=201)`
  - Request body: `task: TaskCreate`
  - Create Task with: user_id=current_user_id, **task.model_dump()
  - Auto-set created_at, updated_at
  - Return: TaskRead with generated id
- **Frontend connection**: Exact endpoint frontend calls to create tasks
- **Test**: curl POST with JSON body, verify task created with correct user_id
- **Complexity**: Medium

### Task 12: GET /api/tasks/{task_id} Endpoint
- **Description**: Implement single task retrieval with ownership check
- **Files**:
  - `backend/routes/tasks.py` (add endpoint)
- **Key elements**:
  - `@router.get("/tasks/{task_id}")`
  - Query: SELECT * FROM tasks WHERE id = :task_id AND user_id = :current_user_id
  - If not found: raise HTTPException(status_code=404)
  - Return: TaskRead
- **Frontend connection**: Endpoint for viewing single task details
- **Test**: Request own task (200), request another user's task (404)
- **Complexity**: Medium

### Task 13: PUT /api/tasks/{task_id} Endpoint
- **Description**: Implement task update endpoint with partial update support
- **Files**:
  - `backend/routes/tasks.py` (add endpoint)
- **Key elements**:
  - `@router.put("/tasks/{task_id}")`
  - Request body: `task_update: TaskUpdate`
  - Query: Find task where id=task_id AND user_id=current_user_id
  - Update only provided fields (exclude_unset=True)
  - Auto-update updated_at timestamp
  - Return: TaskRead
- **Frontend connection**: Endpoint for editing task details
- **Test**: Update title, verify changed; update completed, verify toggled
- **Complexity**: Medium

### Task 14: DELETE /api/tasks/{task_id} Endpoint
- **Description**: Implement task deletion endpoint with ownership check
- **Files**:
  - `backend/routes/tasks.py` (add endpoint)
- **Key elements**:
  - `@router.delete("/tasks/{task_id}", status_code=204)`
  - Query: DELETE FROM tasks WHERE id = :task_id AND user_id = :current_user_id
  - If no rows affected: raise HTTPException(status_code=404)
  - Return: 204 No Content
- **Frontend connection**: Endpoint for removing tasks
- **Test**: Delete own task (204), delete another user's task (404)
- **Complexity**: Medium

### Task 15: PATCH /api/tasks/{task_id}/complete Endpoint
- **Description**: Implement completion toggle shortcut endpoint
- **Files**:
  - `backend/routes/tasks.py` (add endpoint)
- **Key elements**:
  - `@router.patch("/tasks/{task_id}/complete")`
  - Query: Find task, flip completed = !task.completed
  - Update updated_at
  - Return: TaskRead with new completed status
- **Frontend connection**: Quick toggle endpoint for checkbox interactions
- **Test**: Patch on incomplete task (completed=true), patch again (completed=false)
- **Complexity**: Easy

### Task 16: Error Handling & Validation
- **Description**: Add global exception handlers and input validation
- **Files**:
  - `backend/main.py` (add handlers)
  - `backend/routes/tasks.py` (add validation)
- **Key elements**:
  - Custom exception handler for SQLAlchemy errors → 503
  - Validation: title required, max lengths enforced
  - Consistent error response format: {"detail": "message"}
  - 422 for validation errors (FastAPI default)
- **Frontend connection**: Consistent error format for frontend error handling
- **Test**: Send invalid JSON, empty title, verify proper error codes
- **Complexity**: Easy

### Task 17: Integration Testing & Documentation
- **Description**: Create test scripts and API documentation
- **Files**:
  - `backend/TESTING.md` (create)
  - `backend/requirements.txt` (add: pytest, httpx for testing)
- **Key elements**:
  - curl examples for all endpoints
  - Sample JWT token for testing
  - Postman collection or OpenAPI docs link
  - Frontend integration checklist
- **Frontend connection**: Verify all endpoints work with frontend /lib/api.ts
- **Test**: Run through all endpoints with valid tokens, verify frontend can consume
- **Complexity**: Easy

### Task 18: Final Polish & Docker Readiness
- **Description**: Ensure production readiness and docker-compose compatibility
- **Files**:
  - `backend/Dockerfile` (create)
  - `docker-compose.yml` (update/add backend service)
  - `backend/.env.example` (verify completeness)
- **Key elements**:
  - Dockerfile: Python 3.11, pip install, uvicorn run
  - docker-compose: backend on port 8000, env vars, depends_on db (if local)
  - Health check endpoint documented
  - Logging basics configured
- **Frontend connection**: Backend ready for docker-compose up alongside frontend
- **Test**: docker-compose up, verify backend accessible at localhost:8000
- **Complexity**: Medium

---

## Full Integration Test Sequence

After all tasks complete, verify end-to-end:

1. **Start backend**: `uvicorn main:app --reload` or `docker-compose up backend`
2. **Verify health**: `curl http://localhost:8000/health`
3. **Get JWT from frontend**: Login via frontend, extract token from browser dev tools
4. **Test all endpoints**:
   ```bash
   # List tasks (should be empty)
   curl -H "Authorization: Bearer <token>" http://localhost:8000/api/tasks
   
   # Create task
   curl -X POST -H "Authorization: Bearer <token>" -H "Content-Type: application/json" \
        -d '{"title":"Test Task","description":"Testing backend"}' \
        http://localhost:8000/api/tasks
   
   # Get task list (should have 1 task)
   # Update task
   # Toggle complete
   # Delete task
   ```
5. **Test user isolation**: Get token for User B, try to access User A's task → 404
6. **Frontend test**: Run frontend dev server, verify all API calls succeed

---

**Plan complete. Which task would you like to implement first? (e.g., Task 1)**
