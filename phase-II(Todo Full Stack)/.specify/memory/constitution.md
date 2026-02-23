<!--
SYNC IMPACT REPORT
==================
Version change: 0.0.0 (initial) → 1.0.0
Added sections:
  - I. Evolution-First (Phase I → Phase II transition mandate)
  - II. Multi-User Isolation (strict user data boundaries)
  - III. Auth Bridge (JWT/JWKS verification pattern)
  - IV. Persistence Required (Neon Serverless PostgreSQL)
  - V. Agentic Workflow Only (spec → plan → tasks → AI code gen)
  - VI. REST API Design (user_id from JWT, not path)
  - VII. Frontend-Backend Contract (Better Auth + FastAPI)
  - VIII. Testable MVP (5 core features in web context)
Templates requiring updates:
  - ✅ plan-template.md (no changes needed - constitution-agnostic)
  - ✅ spec-template.md (no changes needed - user story format compatible)
  - ✅ tasks-template.md (no changes needed - phase structure compatible)
Follow-up TODOs:
  - TODO: Generate initial 12-15 step implementation plan after constitution acceptance
  - TODO: Create feature specs for authentication bridge and task CRUD operations
-->

# The Evolution of Todo App - Hackathon II Phase II Constitution

## Core Principles

### I. Evolution-First
Phase II MUST transition from Phase I's single-user console application (in-memory/file-based) to a modern multi-user full-stack web application. The evolution summary is non-negotiable: persistent Neon PostgreSQL storage, JWT-based authentication via Better Auth, responsive Next.js UI, and strict user data isolation. Success is measured by launching a web MVP where logged-in users can only access their own tasks.

**Rationale:** This constitution governs a hackathon entry demonstrating agentic development maturity. The evolution from console to web with auth + persistence is the core narrative judges will evaluate.

### II. Multi-User Isolation (NON-NEGOTIABLE)
Every user MUST only access their own tasks. User isolation is enforced at every layer:
- **Database level**: Every task row has `user_id` foreign key NOT NULL
- **API level**: Every endpoint extracts `user_id` from JWT `sub` claim, never from path parameters
- **Query level**: All task queries MUST filter by `user_id == decoded.sub` or return 403 Forbidden
- **404 on mismatch**: If task exists but belongs to different user, return 404 Not Found (not 403) to avoid information leakage

**Rationale:** Security through obscurity is insufficient. User isolation must be provable in code reviews and penetration tests.

### III. Auth Bridge (JWT via JWKS)
Authentication flows from frontend (Better Auth) to backend (FastAPI) via stateless JWT verification:
- **Frontend**: Better Auth with JWT plugin enabled; `jwtClient` issues tokens via `/token` or plugin endpoint
- **Backend**: FastAPI verifies tokens using JWKS endpoint (`/jwks` or `/api/auth/jwks`) for production-grade asymmetric key security
- **Fallback**: Symmetric verification using shared `BETTER_AUTH_SECRET` with HS256 is acceptable only if JWKS adds unacceptable complexity
- **Token claims**: `sub` contains user ID (string), `exp` enforces expiry, `iat` tracks issuance
- **Verification MUST check**: signature, expiry, audience/issuer (if configured), `sub` presence

**Rationale:** Stateless auth eliminates session management complexity in microservices. JWKS provides key rotation capability without redeployment.

### IV. Persistence Required (Neon Serverless PostgreSQL)
All task data MUST persist in Neon Serverless PostgreSQL via SQLModel ORM:
- **Connection**: Use `DATABASE_URL` environment variable (never hardcoded)
- **Async preferred**: SQLModel operations should use async/where possible for performance
- **Schema**: `tasks` table with `id` (int PK autoincrement), `user_id` (str FK), `title` (str max 200), `description` (str | None max 1000), `completed` (bool default False), `created_at`, `updated_at`
- **Indexes**: Required on `user_id` and `completed` for query performance
- **Migrations**: Schema changes require migration scripts (no manual ALTER TABLE)

**Rationale:** Serverless PostgreSQL provides hackathon-ready scalability without infrastructure management. SQLModel provides type safety and async support.

### V. Agentic Workflow Only (NO MANUAL CODING)
All implementation MUST follow the spec-driven agentic workflow:
1. **Read specs**: Always reference `@specs/path.md` before any implementation
2. **Generate plan**: Create detailed implementation plan with technical decisions
3. **Break into tasks**: Decompose into testable, independent tasks
4. **Implement one task at a time**: On explicit command only
5. **Update specs if requirements evolve**: Constitution is living document
6. **Test locally**: Use `docker-compose up` for end-to-end validation

**Manual coding is prohibited.** All code must be AI-generated from specs → plan → tasks workflow.

**Rationale:** This hackathon evaluates agentic development proficiency. The process is as important as the product.

### VI. REST API Design (Base /api/)
All API endpoints MUST follow RESTful conventions with JWT enforcement:
- **Base path**: `/api/` (no versioning in path for MVP)
- **Authorization**: All endpoints require `Authorization: Bearer <jwt>` header
- **User ID extraction**: Never from path; always from JWT `sub` claim
- **Endpoints**:
  - `GET /api/tasks` - List my tasks (query params: `?status=all|pending|completed&sort=created|title`)
  - `POST /api/tasks` - Create `{title: str required, description?: str}`
  - `GET /api/tasks/{task_id}` - Get single task (404 if not mine)
  - `PUT /api/tasks/{task_id}` - Update `{title?, description?, completed?}`
  - `DELETE /api/tasks/{task_id}` - Delete (only if mine, else 404)
  - `PATCH /api/tasks/{task_id}/complete` - Toggle completion status
- **Error codes**: 401 Unauthorized (no/invalid token), 403 Forbidden (valid token but wrong user), 404 Not Found (task doesn't exist or not mine)

**Rationale:** RESTful design with JWT in headers (not path) is industry standard. Explicit error codes enable precise frontend error handling.

### VII. Frontend-Backend Contract (Next.js + FastAPI)
Technology stack is fixed with no deviations allowed:
- **Frontend**: Next.js 16+ with App Router, TypeScript, Tailwind CSS for responsive design (mobile + desktop)
- **Backend**: Python FastAPI with SQLModel ORM (async where possible)
- **Authentication**: Better Auth (latest) with JWT plugin on frontend; PyJWT or python-jose + requests for JWKS fetch/verification on backend
- **Database**: Neon Serverless PostgreSQL accessed via `DATABASE_URL` env var
- **Monorepo structure** (exact):
  ```
  hackathon-todo/
  ├── .spec-kit/config.yaml
  ├── specs/
  │   ├── overview.md
  │   ├── features/task-crud.md
  │   ├── features/authentication.md
  │   ├── api/rest-endpoints.md
  │   ├── database/schema.md
  │   └── ui/...
  ├── CLAUDE.md (root)
  ├── frontend/CLAUDE.md + Next.js app
  ├── backend/CLAUDE.md + FastAPI app
  ├── docker-compose.yml
  └── .env.example
  ```

**Rationale:** Fixed stack eliminates decision paralysis during hackathon. Next.js + FastAPI is proven full-stack combination with excellent AI agent support.

### VIII. Testable MVP (5 Core Features)
The MVP MUST implement exactly 5 basic task operations in web/multi-user context:
1. **Create new task**: Title required, description optional, auto-assigns `user_id` from JWT
2. **List all my tasks**: With optional status filter (`all`/`pending`/`completed`) and sorting (`created_at` or `title`)
3. **View single task details**: Returns 404 if task doesn't exist or doesn't belong to user
4. **Update task**: Title, description, or completion status (partial updates allowed)
5. **Delete task**: Soft delete acceptable, but must be irreversible from UI perspective
6. **Toggle completion**: Dedicated `PATCH /complete` endpoint for quick complete/uncomplete

**Success criteria**: Logged-in user can only see/modify own tasks, data persists across sessions, UI is responsive on mobile and desktop, all 5 features work end-to-end.

**Rationale:** Scope discipline prevents feature creep. These 5 features demonstrate full-stack competency with auth + persistence.

## Security Requirements

**Authentication & Security Model**:
- Frontend issues JWT via Better Auth `jwtClient.token()` or `/token` endpoint
- Backend verifies using JWKS from frontend's `/api/auth/jwks` (preferred) or symmetric `BETTER_AUTH_SECRET`
- Security benefits: Stateless verification, no session lookup, token expiry enforcement, user isolation at every operation
- Errors: 401 Unauthorized (no/invalid token), 403 Forbidden (valid token but wrong user), 404 Not Found (task not found or not mine)
- **NEVER** expose `user_id` in URL paths - always extract from JWT `sub` claim
- **NEVER** return tasks where `task.user_id != decoded.sub`

**Data Handling**:
- `DATABASE_URL` must be stored in `.env` file (never committed to git)
- Use `.env.example` with placeholder values for repository
- All database connections must use connection pooling (SQLModel default)

## Development Workflow

**Agentic Development Rules** (strict enforcement):
- **Workflow**: Read `@specs/...` → Generate plan → Break into tasks → Implement one task at a time on command
- **No manual code**: Only AI-generated code from spec-driven workflow
- **Always reference specs**: Use `@specs/path.md` notation for all spec references
- **Update specs if requirements evolve**: Constitution is living document - amend via `/sp.constitution`
- **Test locally**: Use `docker-compose up` for end-to-end validation before any demo
- **Commit frequently**: Each task completion should result in a git commit with descriptive message

**Timeline & Launch**:
- **Immediate**: Accept this constitution → Generate detailed 12-15 step implementation plan
- **Phase II launch**: After constitution acceptance and plan generation
- **Milestones**:
  1. Setup (project structure, dependencies, docker-compose)
  2. Database + models (Neon connection, SQLModel entities, migrations)
  3. Auth bridge (Better Auth config, JWT plugin, JWKS verification in FastAPI)
  4. API routes (all 6 endpoints with JWT enforcement)
  5. Frontend pages (login/signup, task list, task detail, create/edit forms)
  6. UI polish (responsive design, loading states, error handling)

## Governance

This constitution supersedes all other development practices for Phase II. Amendments require:
1. **Documentation**: All changes must be documented in Sync Impact Report (HTML comment at top)
2. **Approval**: User must explicitly accept constitution changes before implementation continues
3. **Migration plan**: Breaking changes (MAJOR version bumps) require migration strategy
4. **Versioning**: Semantic versioning (MAJOR.MINOR.PATCH):
   - **MAJOR**: Backward-incompatible changes (principle removal, auth flow changes, API breaking changes)
   - **MINOR**: New principles, new endpoints, new features (backward-compatible)
   - **PATCH**: Clarifications, typo fixes, wording improvements (no semantic changes)

**Compliance Review**: All PRs and code reviews MUST verify constitution compliance. Any principle violation must be justified with explicit tradeoff analysis.

**Version**: 1.0.0 | **Ratified**: 2026-02-19 | **Last Amended**: 2026-02-19
