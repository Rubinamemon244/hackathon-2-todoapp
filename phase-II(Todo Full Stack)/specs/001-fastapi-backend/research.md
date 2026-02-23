# Research: FastAPI Backend Implementation

**Feature**: 001-fastapi-backend  
**Date**: 2026-02-23  
**Purpose**: Resolve all technical unknowns and document implementation patterns

---

## Decision: JWT Verification Strategy

**What was chosen**: JWKS-based asymmetric verification with symmetric HS256 fallback

**Why chosen**: 
- Better Auth JWT plugin issues tokens that can be verified via JWKS endpoint
- JWKS provides key rotation without backend redeployment
- Industry-standard pattern for stateless auth in microservices
- Fallback ensures resilience if JWKS endpoint temporarily unavailable

**Alternatives considered**:
- Symmetric-only (HS256 with shared secret): Simpler but no key rotation, less secure
- OAuth2 introspection: Requires stateful token validation, adds latency
- No verification (trust proxy headers): Insecure, violates constitution

**Implementation pattern**:
```python
# Primary: Fetch JWKS from http://localhost:3000/.well-known/jwks.json
# Extract 'kid' from token header, find matching key in JWKS
# Verify with PyJWT using RS256 algorithm
# Fallback: Verify with HS256 using BETTER_AUTH_SECRET
```

---

## Decision: Database Connection Strategy

**What was chosen**: Async SQLAlchemy engine with SQLModel ORM

**Why chosen**:
- Neon Serverless PostgreSQL benefits from connection pooling
- Async support improves throughput under concurrent load
- SQLModel provides type safety (Pydantic + SQLAlchemy)
- Aligns with constitution's "async preferred" principle

**Alternatives considered**:
- Sync SQLAlchemy: Simpler but blocks event loop, lower throughput
- Raw asyncpg: More control but loses ORM benefits, more boilerplate
- SQLAlchemy 2.0 sync with run_in_executor: Works but not idiomatic

**Implementation pattern**:
```python
# Create async engine with connection pool
# Use async_sessionmaker for session creation
# Dependency injection yields session, ensures cleanup
# Tables created on startup via async with engine.begin()
```

---

## Decision: User Isolation Enforcement

**What was chosen**: Extract user_id from JWT `sub` claim, filter all queries by user_id

**Why chosen**:
- Constitution mandates: "Never expose user_id in URL paths"
- JWT sub claim is tamper-proof (signed by Better Auth)
- Database-level isolation prevents accidental cross-user access
- 404 on mismatch (not 403) avoids information leakage

**Alternatives considered**:
- User ID from path parameter: Violates constitution, security risk
- Session-based lookup: Adds latency, defeats stateless auth benefits
- Row-level security in PostgreSQL: Complex, harder to test

**Implementation pattern**:
```python
# In every route: current_user_id: str = Depends(get_current_user)
# Query: SELECT * FROM tasks WHERE id = :id AND user_id = :current_user_id
# If not found: raise HTTPException(status_code=404)
# Never: SELECT * FROM tasks WHERE id = :id (missing user_id filter)
```

---

## Decision: CORS Configuration

**What was chosen**: Allow only http://localhost:3000 with credentials=True

**Why chosen**:
- Frontend runs on localhost:3000 in development
- Credentials required for cookie-based auth (if used)
- Restrictive origin prevents unauthorized cross-origin access

**Alternatives considered**:
- Allow all origins (*): Incompatible with credentials=True, security risk
- Dynamic origin from headers: Complex, potential for header injection
- No CORS (same-origin only): Breaks frontend-backend separation

**Implementation pattern**:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Decision: Error Response Format

**What was chosen**: FastAPI default format with HTTPException

**Why chosen**:
- Consistent with FastAPI conventions
- Automatic 422 for validation errors
- Easy to customize if needed later

**Alternatives considered**:
- Custom exception handler: More control but adds complexity
- RFC 7807 Problem Details: Standardized but overkill for MVP
- GraphQL-style errors: Not applicable to REST API

**Implementation pattern**:
```python
# raise HTTPException(status_code=404, detail="Task not found")
# Response: {"detail": "Task not found"}
# FastAPI handles 422 automatically for Pydantic validation
```

---

## Decision: Table Creation Strategy

**What was chosen**: Automatic table creation on startup via SQLModel metadata

**Why chosen**:
- Zero manual intervention for MVP
- Constitution: "Database tables created automatically on first startup"
- Simple for hackathon context

**Alternatives considered**:
- Alembic migrations: Production-grade but adds complexity
- Manual SQL scripts: Violates constitution requirement
- External migration service: Overkill for single-developer MVP

**Implementation pattern**:
```python
@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
```

---

## Best Practices Applied

### JWT Security
- Always verify signature before trusting claims
- Check `exp` claim for token expiry
- Extract `sub` as string (Better Auth standard)
- Never trust client-provided user_id

### Database Security
- Use parameterized queries (SQLModel default)
- Index user_id for query performance
- SSL mode required for Neon connection
- Connection pooling for efficiency

### API Design
- RESTful conventions (GET list, POST create, PUT update, DELETE remove)
- Consistent error codes (401, 403, 404, 422, 503)
- Bearer token in Authorization header
- Query params for filtering/sorting

### Code Organization
- Dependency injection for db session and current_user
- Separate concerns: routes, schemas, models, auth
- Async throughout for performance
- Type hints for IDE support and validation

---

## Integration Points with Frontend

### Token Flow
1. Frontend: User logs in via Better Auth
2. Frontend: Better Auth issues JWT with sub=user_id
3. Frontend: /lib/api.ts attaches `Authorization: Bearer <token>` to requests
4. Backend: Verifies JWT, extracts sub, enforces user isolation
5. Backend: Returns data only for matching user_id

### API Contract
- Base URL: http://localhost:8000
- All routes under /api/
- Exact paths match frontend /lib/api.ts calls
- Request/response shapes match frontend types

### CORS Requirements
- Frontend origin: http://localhost:3000
- Credentials: true (for potential cookie auth)
- Methods: GET, POST, PUT, DELETE, PATCH
- Headers: Authorization, Content-Type

---

## Resolved Clarifications

All NEEDS CLARIFICATION items from Technical Context resolved:

| Unknown | Resolution |
|---------|------------|
| JWT verification method | JWKS primary, symmetric fallback |
| Database connection pattern | Async SQLAlchemy with SQLModel |
| User isolation enforcement | JWT sub claim + query filtering |
| CORS configuration | localhost:3000 only, credentials=true |
| Error format | FastAPI default HTTPException |
| Table creation | Automatic on startup |

---

**Research complete. All technical unknowns resolved with constitution-aligned decisions.**
