# Backend Development Guidelines

**Tech Stack**: Python 3.11+, FastAPI, SQLModel, Neon PostgreSQL, PyJWT

## Frontend Integration

This backend MUST integrate with the existing Next.js frontend at http://localhost:3000:

- **Authentication**: Frontend uses Better Auth with JWT plugin
- **JWT Verification**: 
  - Primary: JWKS from `http://localhost:3000/.well-known/jwks.json` or `/api/auth/jwks`
  - Fallback: Symmetric HS256 with `BETTER_AUTH_SECRET`
- **Token Claims**: Extract `user_id` from JWT `sub` claim
- **CORS**: Must allow `http://localhost:3000` with credentials

## API Design

- Base path: `/api/`
- All endpoints (except `/health`) require `Authorization: Bearer <jwt_token>`
- User isolation: Every query MUST filter by `user_id` from JWT
- Error codes: 401 (unauthorized), 403 (forbidden), 404 (not found), 422 (validation)

## Database

- Neon Serverless PostgreSQL via `DATABASE_URL` environment variable
- SQLModel ORM with async support
- Automatic table creation on startup
- Indexes on `user_id` and `completed` fields in tasks table

## Security

- NEVER trust client-provided `user_id` - always extract from JWT `sub` claim
- NEVER return tasks where `task.user_id != decoded.sub`
- Return 404 (not 403) when task doesn't belong to user (avoid information leakage)
- SSL mode required for database connection

## Code Organization

- Dependency injection for database sessions and current user
- Separate concerns: routes, schemas, models, auth, core
- Async throughout for performance
- Type hints for IDE support and validation

## Testing

- Manual testing via curl/Postman
- Frontend integration tests
- Health check: `GET /health` should return `{"status": "healthy", "db": "connected"}`

## Environment Variables

Required in `.env` (never commit to git):

```env
BETTER_AUTH_SECRET=<secret>
BETTER_AUTH_URL=http://localhost:3000
DATABASE_URL=postgresql://...
```

## Quick Commands

```bash
# Run development server
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Install dependencies
pip install -r requirements.txt

# Test health endpoint
curl http://localhost:8000/health
```

## Project Structure

```
backend/
├── .env                    # Environment variables (not committed)
├── .env.example            # Template
├── requirements.txt        # Dependencies
├── main.py                 # FastAPI app entry point
├── models.py               # SQLModel database models (legacy, kept for compatibility)
├── db.py                   # Database session management (legacy)
├── routes/
│   └── tasks.py            # Task CRUD endpoints
├── auth/
│   └── dependencies.py     # JWT verification, get_current_user
├── schemas/
│   └── task.py             # Pydantic schemas
├── core/
│   └── config.py           # Configuration from environment
└── models/
    └── task.py             # SQLModel Task entity (canonical)
```

## Constitution Compliance

This backend follows the Hackathon II Phase II Constitution:

- ✅ Multi-user isolation via JWT `sub` claim
- ✅ JWKS verification with symmetric fallback
- ✅ Neon PostgreSQL persistence
- ✅ REST API design with proper error codes
- ✅ Frontend-backend contract (FastAPI + Next.js)
