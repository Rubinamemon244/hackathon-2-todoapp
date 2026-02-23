# Tasks: FastAPI Backend Implementation

**Feature**: 001-fastapi-backend  
**Input**: Design documents from `specs/001-fastapi-backend/`  
**Prerequisites**: plan.md (complete), spec.md (4 user stories), research.md, data-model.md, contracts/api-schema.yaml  
**Tests**: Manual testing via curl/Postman, frontend integration tests (no automated test tasks included)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

Backend project structure at repository root: `backend/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create backend directory structure: backend/, backend/routes/, backend/auth/, backend/schemas/, backend/core/, backend/db/
- [X] T002 [P] Create backend/.env with exact values: BETTER_AUTH_SECRET, BETTER_AUTH_URL, DATABASE_URL (from plan.md)
- [X] T003 [P] Create backend/.env.example template with placeholder values
- [X] T004 [P] Create backend/requirements.txt with dependencies: fastapi, uvicorn[standard], sqlmodel, psycopg2-binary, pyjwt, httpx, python-dotenv, pydantic-settings
- [X] T005 [P] Create backend/CLAUDE.md with backend-specific guidelines and frontend integration notes

**✅ Phase 1 Complete**: Setup finished on 2026-02-23

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T006 [P] Create backend/core/__init__.py (empty module initializer)
- [X] T007 [P] Create backend/core/config.py with Settings class (BaseSettings), load BETTER_AUTH_SECRET, BETTER_AUTH_URL, DATABASE_URL, CORS_ORIGINS
- [X] T008 [P] Create backend/db/__init__.py (empty module initializer)
- [X] T009 [P] Create backend/db/session.py with async engine, async_sessionmaker, get_db() dependency, SSL mode enforcement
- [X] T010 [P] Create backend/models/__init__.py (empty module initializer)
- [X] T011 [P] Create backend/models/task.py with Task SQLModel class (id, user_id, title, description, completed, created_at, updated_at, indexes)
- [X] T012 [P] Create backend/schemas/__init__.py (empty module initializer)
- [X] T013 [P] Create backend/schemas/task.py with TaskCreate, TaskUpdate, TaskRead Pydantic schemas
- [X] T014 [P] Create backend/auth/__init__.py (empty module initializer)
- [X] T015 Create backend/auth/dependencies.py with fetch_jwks(), verify_token_with_jwks(), verify_token_symmetric(), decode_token(), get_current_user() dependency
- [X] T016 [P] Create backend/routes/__init__.py (empty module initializer)
- [X] T017 Create backend/main.py with FastAPI app, CORS middleware, startup event (create tables), /health endpoint, include routes at /api

**✅ Phase 2 Complete**: Foundation finished on 2026-02-23 - Ready for user story implementation

---

## Phase 3: User Story 1 - User Authentication & Authorization (Priority: P1) 🎯 MVP

**Goal**: Implement JWT verification and authentication dependency that works with Better Auth tokens issued by the frontend

**Independent Test**: Can be fully tested by making authenticated API calls with valid/invalid JWT tokens and verifying that only authorized users can access their data

### Implementation for User Story 1

- [X] T018 [US1] Implement fetch_jwks() in backend/auth/dependencies.py: async function to fetch JWKS from BETTER_AUTH_URL/.well-known/jwks.json using httpx
- [X] T019 [US1] Implement verify_token_with_jwks() in backend/auth/dependencies.py: PyJWT verification with RS256, extract kid from token header, find matching key in JWKS
- [X] T020 [US1] Implement verify_token_symmetric() in backend/auth/dependencies.py: HS256 verification using BETTER_AUTH_SECRET as fallback
- [X] T021 [US1] Implement decode_token() in backend/auth/dependencies.py: unified function trying JWKS first, then symmetric fallback, extract sub claim as user_id
- [X] T022 [US1] Implement get_current_user() dependency in backend/auth/dependencies.py: HTTPBearer for Authorization header, verify token, raise 401 on failure, return user_id (str)
- [X] T023 [US1] Configure CORS middleware in backend/main.py: allow_origins=["http://localhost:3000"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"]
- [X] T024 [US1] Add startup event in backend/main.py: @app.on_event("startup") async with engine.begin() to create tables via SQLModel.metadata.create_all()
- [X] T025 [US1] Create health check endpoint in backend/main.py: @app.get("/health") return {"status": "healthy", "db": "connected"}

**✅ Phase 3 Complete**: User Story 1 (Authentication) finished on 2026-02-23
**Test**: Start uvicorn, hit /health (200 OK), test auth with valid/invalid tokens

---

## Phase 4: User Story 2 - Task Management CRUD Operations (Priority: P2)

**Goal**: Implement full CRUD operations (Create, Read, Update, Delete) for tasks with strict user isolation

**Independent Test**: Can be tested by performing all CRUD operations on tasks and verifying data persistence and retrieval, with only the authenticated user's tasks returned

### Implementation for User Story 2

- [X] T026 [P] [US2] Create backend/routes/tasks.py with router setup: APIRouter(prefix="/api", tags=["Tasks"])
- [X] T027 [US2] Implement GET /api/tasks endpoint in backend/routes/tasks.py: @router.get("/tasks"), dependencies current_user_id and db, query all tasks WHERE user_id = current_user_id, return List[TaskRead]
- [X] T028 [US2] Implement POST /api/tasks endpoint in backend/routes/tasks.py: @router.post("/tasks", status_code=201), request body TaskCreate, create Task with user_id=current_user_id, auto-set timestamps, return TaskRead
- [X] T029 [US2] Implement GET /api/tasks/{task_id} endpoint in backend/routes/tasks.py: @router.get("/tasks/{task_id}"), query WHERE id=task_id AND user_id=current_user_id, raise 404 if not found, return TaskRead
- [X] T030 [US2] Implement PUT /api/tasks/{task_id} endpoint in backend/routes/tasks.py: @router.put("/tasks/{task_id}"), request body TaskUpdate, update only provided fields (exclude_unset=True), auto-update updated_at, return TaskRead
- [X] T031 [US2] Implement DELETE /api/tasks/{task_id} endpoint in backend/routes/tasks.py: @router.delete("/tasks/{task_id}", status_code=204), DELETE WHERE id=task_id AND user_id=current_user_id, raise 404 if no rows affected
- [X] T032 [US2] Include task routes in backend/main.py: app.include_router(routes.tasks.router)

**✅ Phase 4 Complete**: User Story 2 (CRUD) finished on 2026-02-23

---

## Phase 5: User Story 3 - Task Filtering and Sorting (Priority: P3)

**Goal**: Add filtering by completion status and sorting options to the task list endpoint

**Independent Test**: Can be tested by applying different filter and sort combinations and verifying the returned task list order and content

### Implementation for User Story 3

- [X] T033 [US3] Update GET /api/tasks endpoint in backend/routes/tasks.py: add query parameters status (Literal["all", "pending", "completed"] = "all") and sort (Literal["created", "title"] = "created")
- [X] T034 [US3] Implement status filtering in backend/routes/tasks.py: if status != "all", add WHERE completed = (status == "completed") to query
- [X] T035 [US3] Implement sorting in backend/routes/tasks.py: if sort == "created", ORDER BY created_at DESC; if sort == "title", ORDER BY title ASC

**✅ Phase 5 Complete**: User Story 3 (Filtering/Sorting) finished on 2026-02-23

---

## Phase 6: User Story 4 - Task Completion Toggle (Priority: P3)

**Goal**: Implement dedicated endpoint for quickly toggling task completion status

**Independent Test**: Can be tested by calling the toggle endpoint and verifying the completion status flips between true and false

### Implementation for User Story 4

- [X] T036 [US4] Implement PATCH /api/tasks/{task_id}/complete endpoint in backend/routes/tasks.py: @router.patch("/tasks/{task_id}/complete"), query task WHERE id=task_id AND user_id=current_user_id, flip completed = !completed, update updated_at, return TaskRead
- [X] T037 [US4] Add 404 handling in PATCH /complete endpoint: raise HTTPException(status_code=404) if task not found or doesn't belong to user

**✅ Phase 6 Complete**: User Story 4 (Toggle) finished on 2026-02-23
- Test: PATCH /api/tasks/{id}/complete for non-existent task → 404 Not Found

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T038 Add error handling in backend/main.py: custom exception handler for SQLAlchemy errors returning 503 Service Unavailable
- [X] T039 Add validation in backend/schemas/task.py: enforce title max_length=200, description max_length=1000, title required (min_length=1)
- [X] T040 [P] Create backend/TESTING.md with curl examples for all endpoints, sample JWT token usage, frontend integration checklist
- [X] T041 [P] Create backend/Dockerfile: FROM python:3.11, COPY requirements.txt, RUN pip install, COPY ., CMD uvicorn main:app --host 0.0.0.0 --port 8000
- [X] T042 [P] Create or update docker-compose.yml: add backend service on port 8000, environment variables from .env, depends_on db (if local database used)
- [X] T043 [P] Update backend/.env.example with all required variables and comments explaining each

**✅ Phase 7 Complete**: Polish finished on 2026-02-23 - Backend production-ready

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3 → P4)
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Depends on US1 for auth, but independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Extends US2, independently testable
- **User Story 4 (P3)**: Can start after Foundational (Phase 2) - Independent endpoint, independently testable

### Within Each User Story

- Models before services (if applicable)
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- **Setup phase**: T002, T003, T004, T005 can all run in parallel (different files)
- **Foundational phase**: T006-T014 can run in parallel (different files), T015-T017 must follow
- **User stories**: Once Foundational completes, US1, US2, US3, US4 can start in parallel (different endpoints/files)
- **Polish phase**: T040, T041, T042, T043 can run in parallel

---

## Parallel Example: Foundational Phase

```bash
# Launch all module initializers together:
Task: "Create backend/core/__init__.py"
Task: "Create backend/db/__init__.py"
Task: "Create backend/models/__init__.py"
Task: "Create backend/schemas/__init__.py"
Task: "Create backend/auth/__init__.py"
Task: "Create backend/routes/__init__.py"

# Then in parallel:
Task: "Create backend/core/config.py"
Task: "Create backend/db/session.py"
Task: "Create backend/models/task.py"
Task: "Create backend/schemas/task.py"

# Finally:
Task: "Create backend/auth/dependencies.py" (depends on config, session)
Task: "Create backend/main.py" (depends on all above)
```

---

## Parallel Example: User Story 2 (CRUD Operations)

```bash
# Once auth dependency (US1) is ready, all CRUD endpoints can be implemented in parallel:
Task: "Implement GET /api/tasks endpoint"
Task: "Implement POST /api/tasks endpoint"
Task: "Implement GET /api/tasks/{task_id} endpoint"
Task: "Implement PUT /api/tasks/{task_id} endpoint"
Task: "Implement DELETE /api/tasks/{task_id} endpoint"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T005)
2. Complete Phase 2: Foundational (T006-T017)
3. Complete Phase 3: User Story 1 (T018-T025)
4. **STOP and VALIDATE**: Test authentication with valid/invalid tokens
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 (Auth) → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 (CRUD) → Test independently → Deploy/Demo
4. Add User Story 3 (Filtering/Sorting) → Test independently → Deploy/Demo
5. Add User Story 4 (Toggle) → Test independently → Deploy/Demo
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Auth - T018-T025)
   - Developer B: User Story 2 (CRUD - T026-T032)
   - Developer C: User Story 3 + 4 (Features - T033-T037)
3. Stories complete and integrate independently
4. Team completes Polish phase together

---

## Task Summary

| Phase | Description | Task Count |
|-------|-------------|------------|
| 1 | Setup | 5 |
| 2 | Foundational | 12 |
| 3 | User Story 1 (Auth) | 8 |
| 4 | User Story 2 (CRUD) | 7 |
| 5 | User Story 3 (Filtering/Sorting) | 3 |
| 6 | User Story 4 (Toggle) | 2 |
| 7 | Polish | 6 |
| **Total** | **All phases** | **43** |

---

## Notes

- [P] tasks = different files, no dependencies, can run in parallel
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All tasks include exact file paths for clarity
- No automated test tasks included (manual testing via curl/Postman)

---

**Tasks complete. Ready for implementation. Start with Phase 1 Setup tasks.**
