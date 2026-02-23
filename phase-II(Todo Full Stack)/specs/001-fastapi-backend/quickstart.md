# Quickstart: FastAPI Backend Setup

**Feature**: 001-fastapi-backend  
**Date**: 2026-02-23  
**Time to complete**: 15 minutes

---

## Prerequisites

- Python 3.11 or higher
- pip (Python package manager)
- Access to Neon PostgreSQL database (DATABASE_URL provided)
- Frontend running on http://localhost:3000 (for JWT tokens)

---

## Step 1: Create Environment File

Create `backend/.env` with the following exact values:

```env
BETTER_AUTH_SECRET=oPNXeMEmvD0tJAPYGNLEDyy97AZZxzTu
BETTER_AUTH_URL=http://localhost:3000
DATABASE_URL=postgresql://neondb_owner:npg_FSaQDIk6Xs2J@ep-little-glitter-ahba7bwd-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

**⚠️ Security Note**: Never commit `.env` to git. It's already in `.gitignore`.

---

## Step 2: Install Dependencies

From the `backend/` directory:

```bash
pip install -r requirements.txt
```

**Dependencies**:
- `fastapi` - Web framework
- `uvicorn[standard]` - ASGI server
- `sqlmodel` - ORM (SQLAlchemy + Pydantic)
- `psycopg2-binary` - PostgreSQL adapter
- `pyjwt` - JWT verification
- `httpx` - Async HTTP client (for JWKS fetch)
- `python-dotenv` - Environment variable loading
- `pydantic-settings` - Settings management

---

## Step 3: Verify Project Structure

Ensure your backend directory matches:

```
backend/
├── .env                    # ✅ Created in Step 1
├── .env.example            # Template (provided)
├── requirements.txt        # Dependencies
├── CLAUDE.md              # Backend guidelines
├── main.py                # FastAPI app
├── models.py              # Database models
├── db.py                  # Database session
├── routes/
│   └── tasks.py           # Task endpoints
├── auth/
│   └── dependencies.py    # JWT auth
├── schemas/
│   └── task.py            # Pydantic schemas
└── core/
    └── config.py          # Configuration
```

---

## Step 4: Start the Server

From the `backend/` directory:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Expected output**:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

---

## Step 5: Test Health Endpoint

```bash
curl http://localhost:8000/health
```

**Expected response**:
```json
{
  "status": "healthy",
  "db": "connected"
}
```

If you see this, the backend is running and connected to Neon PostgreSQL!

---

## Step 6: View API Documentation

FastAPI auto-generates interactive docs:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

These show all endpoints, request/response schemas, and let you test directly in the browser.

---

## Step 7: Test with Frontend Token

### Get JWT Token

1. Open frontend at http://localhost:3000
2. Login with your credentials
3. Open browser DevTools → Application/Storage → Local Storage
4. Find the JWT token (look for `token` or `auth-token`)
5. Copy the token value

### Test API Call

```bash
# Replace <YOUR_TOKEN> with the actual JWT token
curl -H "Authorization: Bearer <YOUR_TOKEN>" \
  http://localhost:8000/api/tasks
```

**Expected response**: `[]` (empty array if no tasks exist)

### Create a Task

```bash
curl -X POST \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"title":"My first task","description":"Testing the backend"}' \
  http://localhost:8000/api/tasks
```

**Expected response**:
```json
{
  "id": 1,
  "user_id": "user-id-from-jwt",
  "title": "My first task",
  "description": "Testing the backend",
  "completed": false,
  "created_at": "2026-02-23T10:00:00Z",
  "updated_at": "2026-02-23T10:00:00Z"
}
```

---

## Common Issues & Solutions

### Issue: ModuleNotFoundError

**Error**: `No module named 'fastapi'`

**Solution**: Ensure you're in the `backend/` directory and run:
```bash
pip install -r requirements.txt
```

---

### Issue: Database Connection Failed

**Error**: `Error connecting to database`

**Solutions**:
1. Verify `DATABASE_URL` in `.env` is correct
2. Check network connection to Neon
3. Ensure SSL mode is included in connection string

---

### Issue: CORS Error from Frontend

**Error**: `Access to fetch at ... has been blocked by CORS policy`

**Solution**: Verify CORS middleware is configured in `main.py`:
```python
allow_origins=["http://localhost:3000"]
```

---

### Issue: 401 Unauthorized

**Error**: `{"detail": "Not authenticated"}`

**Solutions**:
1. Ensure `Authorization` header is present
2. Verify token format: `Bearer <token>` (with space)
3. Check token hasn't expired
4. Confirm token is from Better Auth (frontend)

---

### Issue: 404 Not Found for Task

**Error**: `{"detail": "Task not found"}` when task exists

**Cause**: Task belongs to a different user

**Explanation**: Backend enforces user isolation. You can only access tasks where `task.user_id` matches your JWT `sub` claim.

---

## Docker Deployment (Optional)

### Build Docker Image

```bash
docker build -t hackathon-backend .
```

### Run with Docker Compose

```bash
docker-compose up backend
```

Backend will be available at http://localhost:8000

---

## Next Steps

After setup:

1. ✅ Verify health endpoint works
2. ✅ Test all CRUD endpoints with valid tokens
3. ✅ Test user isolation (try accessing another user's task)
4. ✅ Integrate with frontend (ensure /lib/api.ts calls work)
5. ✅ Test filtering and sorting
6. ✅ Test completion toggle

---

## Development Commands

```bash
# Run server with auto-reload
uvicorn main:app --reload

# Run server without auto-reload (production)
uvicorn main:app --host 0.0.0.0 --port 8000

# Check dependencies
pip list

# Update dependencies
pip install --upgrade -r requirements.txt

# Test database connection
python -c "from db.session import engine; print('DB OK')"
```

---

## Support

- **API Docs**: http://localhost:8000/docs
- **Spec**: See `specs/001-fastapi-backend/spec.md`
- **Plan**: See `specs/001-fastapi-backend/plan.md`
- **Contracts**: See `specs/001-fastapi-backend/contracts/api-schema.yaml`

---

**Quickstart complete. Backend ready for development!**
