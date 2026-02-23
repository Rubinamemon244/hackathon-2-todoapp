---
id: 1
title: fastapi-backend-spec
stage: spec
date: 2026-02-23
surface: agent
model: qwen-coder-plus
feature: 001-fastapi-backend
branch: 001-fastapi-backend
user: developer
command: /sp.specify Backend Specification for Hackathon II Todo App - Phase II
labels: [backend, fastapi, authentication, rest-api]
links:
  spec: specs/001-fastapi-backend/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-fastapi-backend/spec.md
  - specs/001-fastapi-backend/checklists/requirements.md
tests:
  - null
---

## Prompt

Backend Specification for Hackathon II Todo App - Phase II (Full Backend + Frontend Integration) Target: Build COMPLETE, production-ready Python FastAPI backend that fully integrates with the already-built beautiful frontend (Next.js on http://localhost:3000). This backend must work perfectly with the frontend's /lib/api.ts calls and Better Auth JWT tokens. Environment Variables (use exactly these — create .env in backend/ and root): BETTER_AUTH_SECRET=oPNXeMEmvD0tJAPYGNLEDyy97AZZxzTu BETTER_AUTH_URL=http://localhost:3000 DATABASE_URL=postgresql://neondb_owner:npg_FSaQDIk6Xs2J@ep-little-glitter-ahba7bwd-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require Core Requirements (must follow 100%): Tech Stack (strict): - FastAPI (latest) - SQLModel (for ORM + Pydantic models) - Async support where possible (Neon benefits) - PyJWT + httpx for JWT verification - Uvicorn ASGI server - CORS enabled for frontend[](http://localhost:3000) Authentication Integration (Critical — must work with frontend): - Frontend uses Better Auth JWT plugin → issues JWT token - Backend must verify JWT using: 1. Primary: JWKS endpoint → http://localhost:3000/api/auth/jwks (or /jwks) 2. Fallback: Symmetric HS256 using BETTER_AUTH_SECRET - Extract user_id from token['sub'] (Better Auth standard) - Create dependency get_current_user() that returns user_id or raises 401/403 - Every task route must enforce: task.user_id == current_user_id Database: - Neon Serverless PostgreSQL using DATABASE_URL - Two tables via SQLModel: - tasks (id, user_id: str, title, description, completed, created_at, updated_at) - users table reference (Better Auth manages it, we just use user_id FK) REST API Endpoints (exact paths — frontend will call these): Base URL: http://localhost:8000 All routes under /api/ All require Authorization: Bearer <jwt_token> - GET /api/tasks ?status=all|pending|completed&sort=created|title - POST /api/tasks {title: str required, description?: str} - GET /api/tasks/{task_id} - PUT /api/tasks/{task_id} {title?, description?, completed?} - DELETE /api/tasks/{task_id} - PATCH /api/tasks/{task_id}/complete → toggle completed Additional Requirements: - CORS middleware: allow origin http://localhost:3000, credentials=True - Proper error handling: 401 Unauthorized, 403 Forbidden (wrong user), 404 Not Found - Pydantic models for request/response (TaskCreate, TaskRead, TaskUpdate) - Automatic created_at / updated_at handling - Health check endpoint: GET /health - Startup event: create tables if not exist - Use python-dotenv to load .env Project Structure (create exactly in /backend/): backend/ ├── main.py ├── models.py ├── db.py ├── routes/ │ └── tasks.py ├── auth/ │ └── dependencies.py ├── schemas/ │ └── task.py ├── core/ │ └── config.py ├── .env ├── requirements.txt └── CLAUDE.md (backend guidelines) Implementation Rules: - Use dependency injection for DB session and current_user - Async routes where possible - Return JSONResponse or FastAPI models - Secure: No leaking other users' data - Ready for docker-compose (port 8000) - Add detailed comments for frontend integration points First Output After Accepting This Spec: Generate a clear, numbered implementation plan with 12–18 small sequential tasks. Each task must mention: - Exact files to create/edit - Key code sections - How it connects to frontend After plan, wait for user command like "Implement task 3" Start now: Accept this full backend specification. Output the detailed 12–18 task implementation plan immediately. Focus on making backend 100% compatible with the beautiful frontend already built.

## Response snapshot

Created feature specification for FastAPI backend implementation with:
- 4 user stories prioritized (Authentication P1, CRUD P2, Filtering/Sorting P3, Toggle P3)
- 17 functional requirements defined
- 8 measurable success criteria established
- Complete edge cases documented
- Specification quality checklist created and validated

## Outcome

- ✅ Impact: Specification ready for technical planning phase
- 🧪 Tests: All quality checklist items passed
- 📁 Files: 2 files created (spec.md, requirements.md checklist)
- 🔁 Next prompts: /sp.plan or /sp.clarify
- 🧠 Reflection: Specification successfully captures all business requirements without implementation details

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS - All checklist items validated
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Proceed to technical planning with /sp.plan
