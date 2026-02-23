---
id: 001
title: phase-ii-constitution-create
stage: constitution
date: 2026-02-19
surface: agent
model: qwen-2.5-72b
feature: phase-ii-setup
branch: main
user: sss
command: /sp.constitution Full-Stack Web Application Constitution for The Evolution of Todo App - Hackathon II Phase II
labels: ["constitution", "phase-ii", "hackathon", "governance", "multi-user", "authentication"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - N/A (constitution document creation)
---

## Prompt

/sp.constitution Full-Stack Web Application Constitution for The Evolution of Todo App - Hackathon II Phase II

Target Audience: Hackathon judges evaluating advanced agentic full-stack development using Claude Code + Spec-Kit Plus in a monorepo. Developers building secure multi-user todo apps, and AI agents implementing transitions from console to web.

Project Focus: Create a comprehensive, authoritative constitution that officially governs the transition from Phase I (in-memory console app) to Phase II (modern multi-user full-stack web application with persistent storage in Neon Serverless PostgreSQL, JWT-based authentication via Better Auth, and strict user data isolation).

This document serves as the foundational governance for the entire Phase II, defining high-level goals, requirements, success model, technology stack, monorepo structure, authentication bridge, and strict agentic development rules. No manual coding allowed — all implementation via agentic workflow.

Evolution Summary:
- Phase I: Single-user console app (in-memory or local file)
- Phase II: Multi-user responsive web app with:
  - Persistent Neon PostgreSQL storage
  - User signup/signin via Better Auth (frontend)
  - JWT tokens for stateless backend verification (FastAPI)
  - 100% user isolation: each user only accesses their own tasks
  - RESTful API + responsive Next.js UI

Core Success Criteria:
- Clearly articulates evolution to multi-user web with auth + Neon persistence
- Implements exactly 5 basic task features in web context: Create, List (filtered), View, Update, Delete + Toggle Complete
- Details REST API endpoints with full auth enforcement
- Explains JWT bridge (Better Auth → JWKS → FastAPI verification) without repeating console details
- Enforces agentic workflow: spec → plan → tasks → AI code gen only
- Timeline: Immediate generation to launch Phase II agentic development

Specific Sections Required:

1. Project Overview
   - Describe evolution from console to multi-user web MVP
   - Core features: Task CRUD + Mark Complete in web/multi-user context
   - MVP success: Logged-in user can only see/modify own tasks, data persists in Neon, UI responsive on mobile/desktop

2. Requirements & Features
   - Must implement 5 basic operations as web features:
     - Create new task (title required, desc optional)
     - List all my tasks (with optional status filter: all/pending/completed)
     - View single task details
     - Update task (title/desc)
     - Delete task
     - Toggle completion status (PATCH)
   - Additional: Basic sorting (e.g., by created_at or title)

3. Technology Stack (strict — no deviations)
   - Frontend: Next.js 16+ (App Router), TypeScript, Tailwind CSS
   - Backend: Python FastAPI, SQLModel ORM (async where possible)
   - Database: Neon Serverless PostgreSQL (connect via DATABASE_URL env)
   - Authentication: Better Auth (latest) with JWT plugin enabled
     - Frontend issues JWT via /token or jwtClient plugin
     - Backend verifies using JWKS endpoint (/jwks) for production-grade security (preferred over shared secret)
     - Or fallback: shared BETTER_AUTH_SECRET for symmetric verification
   - Other: PyJWT or python-jose + requests for JWKS fetch/verification in FastAPI

4. REST API Endpoints (base /api/ — user_id NOT in path; enforced via JWT)
   - All endpoints require Authorization: Bearer <jwt>
   - GET    /api/tasks                List my tasks (?status=all|pending|completed &sort=created|title)
   - POST   /api/tasks                Create {title: str required, description?: str}
   - GET    /api/tasks/{task_id}      Get one (404 if not mine)
   - PUT    /api/tasks/{task_id}      Update {title?, description?, completed?}
   - DELETE /api/tasks/{task_id}      Delete (only if mine)
   - PATCH  /api/tasks/{task_id}/complete  Toggle completed (return updated task)

5. Authentication & Security Model
   - Frontend (Better Auth + JWT plugin):
     - Enable jwt() plugin in auth config
     - Use jwtClient() for easy token retrieval: authClient.token()
     - Attach token to all API calls via custom fetch/axios interceptor
   - Backend (FastAPI JWT verification):
     - Dependency to fetch JWKS from frontend's /api/auth/jwks (or /jwks)
     - Verify token signature, expiry, audience/issuer
     - Extract user id from sub claim (or custom getSubject)
     - Enforce: task.user_id == decoded.sub → else 403
   - Fallback symmetric: If JWKS not used, share BETTER_AUTH_SECRET and verify with HS256
   - Security benefits: Stateless, no session lookup, token expiry, user isolation enforced at every operation
   - Errors: 401 Unauthorized (no/invalid token), 403 Forbidden (wrong user), 404 Not Found

6. Database Schema (SQLModel)
   - users: managed by Better Auth (id: str PK, email, name?, created_at, ...)
   - tasks:
     - id: int PK autoincrement
     - user_id: str FK users.id NOT NULL
     - title: str NOT NULL (max 200)
     - description: str | None (max 1000)
     - completed: bool default False
     - created_at: datetime default now
     - updated_at: datetime default now (onupdate now)
   - Indexes: user_id, completed

7. Monorepo Structure (exact)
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
   ├── frontend/CLAUDE.md + Next.js
   ├── backend/CLAUDE.md + FastAPI
   ├── docker-compose.yml
   └── .env.example

8. Agentic Development Rules (strict)
   - Workflow: Read @specs/... → Generate plan → Break tasks → Implement one task at a time on command
   - No manual code — only AI-generated
   - Always reference specs with @specs/path.md
   - Update specs if requirements evolve
   - Test locally: docker-compose up

9. Timeline & Launch
   - Immediate: Accept this constitution → generate initial plan (10-15 tasks)
   - Phase II launch: After constitution acceptance
   - Milestones: Setup → DB + models → Auth bridge → API routes → Frontend pages → UI polish

Accept this constitution to officially launch Phase II agentic development.
Generate next: Detailed 12-15 step implementation plan covering setup to MVP.

## Response snapshot

Created Phase II Constitution v1.0.0 with 8 core principles governing the evolution from console to multi-user web app. Document includes:

- **8 Core Principles**: Evolution-First, Multi-User Isolation (NON-NEGOTIABLE), Auth Bridge (JWT/JWKS), Persistence Required (Neon), Agentic Workflow Only, REST API Design, Frontend-Backend Contract, Testable MVP (5 features)
- **Security Requirements**: JWT verification flow, error codes (401/403/404), user isolation enforcement
- **Development Workflow**: Strict agentic workflow (spec → plan → tasks → AI code gen), no manual coding
- **Timeline**: Immediate plan generation → Phase II launch → 6 milestones (Setup → DB → Auth → API → Frontend → Polish)
- **Governance**: Semantic versioning, amendment process, compliance review requirements

Sync Impact Report embedded as HTML comment tracking version change (0.0.0 → 1.0.0), added sections, and template validation status.

## Outcome

- ✅ Impact: Phase II Constitution v1.0.0 ratified, establishing governance for multi-user todo app with Neon PostgreSQL + Better Auth JWT + FastAPI + Next.js
- 🧪 Tests: N/A (governance document)
- 📁 Files: 1 created (.specify/memory/constitution.md)
- 🔁 Next prompts: Run `/sp.plan` to generate 12-15 step implementation plan
- 🧠 Reflection: Constitution successfully captures all 9 required sections from user input, with 8 principles mapping to evolution summary, tech stack, API design, auth model, schema, monorepo, agentic rules, and timeline

## Evaluation notes (flywheel)

- Failure modes observed: None - constitution creation successful
- Graders run and results: N/A (document creation)
- Prompt variant: /sp.constitution with full user requirements
- Next experiment: Generate implementation plan with `/sp.plan` command
