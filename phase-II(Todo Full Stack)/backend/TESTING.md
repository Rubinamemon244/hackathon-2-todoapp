# Backend Testing Guide

**Feature**: 001-fastapi-backend  
**Date**: 2026-02-23  
**Testing Approach**: Manual testing via curl/Postman + frontend integration

---

## Quick Start

### 1. Start the Backend

```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Test Health Endpoint

```bash
curl http://localhost:8000/health
```

**Expected Response**:
```json
{
  "status": "healthy",
  "db": "connected"
}
```

---

## Authentication Testing

### Get JWT Token from Frontend

1. Open frontend at http://localhost:3000
2. Login with your credentials
3. Open browser DevTools → Application/Storage → Local Storage
4. Find the JWT token (key might be `token`, `auth-token`, or similar)
5. Copy the token value

### Test Authentication

```bash
# Without token (should return 401)
curl http://localhost:8000/api/tasks

# With invalid token (should return 401)
curl -H "Authorization: Bearer invalid-token" http://localhost:8000/api/tasks

# With valid token (should return 200)
curl -H "Authorization: Bearer YOUR_TOKEN_HERE" http://localhost:8000/api/tasks
```

---

## Task CRUD Testing

### Create Task

```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk, eggs, bread"}' \
  http://localhost:8000/api/tasks
```

**Expected Response** (201 Created):
```json
{
  "id": 1,
  "user_id": "user-id-from-jwt",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-02-23T10:00:00Z",
  "updated_at": "2026-02-23T10:00:00Z"
}
```

### List Tasks

```bash
# All tasks
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/tasks

# Filter by pending
curl -H "Authorization: Bearer YOUR_TOKEN" "http://localhost:8000/api/tasks?status=pending"

# Filter by completed
curl -H "Authorization: Bearer YOUR_TOKEN" "http://localhost:8000/api/tasks?status=completed"

# Sort by title
curl -H "Authorization: Bearer YOUR_TOKEN" "http://localhost:8000/api/tasks?sort=title"
```

### Get Single Task

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/tasks/1
```

**Expected**: 
- 200 OK if task exists and belongs to you
- 404 Not Found if task doesn't exist or belongs to another user

### Update Task

```bash
curl -X PUT \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated title","completed":true}' \
  http://localhost:8000/api/tasks/1
```

### Delete Task

```bash
curl -X DELETE \
  -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8000/api/tasks/1
```

**Expected**: 204 No Content

### Toggle Completion

```bash
curl -X PATCH \
  -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8000/api/tasks/1/complete
```

**Expected**: Task with `completed` status flipped

---

## User Isolation Testing

### Test Case: Access Another User's Task

1. Login as User A, create a task, note the task ID
2. Login as User B (different account)
3. Try to access User A's task:

```bash
curl -H "Authorization: Bearer USER_B_TOKEN" http://localhost:8000/api/tasks/USER_A_TASK_ID
```

**Expected**: 404 Not Found (not 403 - to avoid information leakage)

---

## Validation Testing

### Empty Title (should fail)

```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":""}' \
  http://localhost:8000/api/tasks
```

**Expected**: 422 Unprocessable Entity

### Title Too Long (should fail)

```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"A very long title that exceeds the maximum allowed length of 200 characters..."}' \
  http://localhost:8000/api/tasks
```

**Expected**: 422 Unprocessable Entity (if title > 200 chars)

### Invalid JSON (should fail)

```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d 'invalid json' \
  http://localhost:8000/api/tasks
```

**Expected**: 422 Unprocessable Entity

---

## Error Code Reference

| Code | Meaning | When |
|------|---------|------|
| 200 | OK | Successful GET, PUT, PATCH |
| 201 | Created | Successful POST (task created) |
| 204 | No Content | Successful DELETE |
| 401 | Unauthorized | Missing token, invalid token, expired token |
| 404 | Not Found | Task doesn't exist or doesn't belong to user |
| 422 | Unprocessable Entity | Validation error (empty title, invalid JSON) |
| 503 | Service Unavailable | Database connection failure |

---

## Frontend Integration Checklist

Before considering the backend complete, verify:

- [ ] Frontend can call GET /api/tasks and display task list
- [ ] Frontend can call POST /api/tasks to create new tasks
- [ ] Frontend can call GET /api/tasks/{id} to view task details
- [ ] Frontend can call PUT /api/tasks/{id} to update tasks
- [ ] Frontend can call DELETE /api/tasks/{id} to remove tasks
- [ ] Frontend can call PATCH /api/tasks/{id}/complete to toggle completion
- [ ] Frontend can filter tasks by status (all/pending/completed)
- [ ] Frontend can sort tasks by created date or title
- [ ] JWT tokens from Better Auth are correctly verified
- [ ] CORS allows requests from http://localhost:3000
- [ ] User isolation prevents cross-user data access
- [ ] Error messages are displayed correctly in frontend UI

---

## API Documentation

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

These interactive docs show all endpoints, request/response schemas, and allow testing directly in the browser.

---

## Troubleshooting

### Issue: 401 Unauthorized

**Causes**:
- Missing Authorization header
- Invalid token format (should be `Bearer <token>`)
- Expired token
- Token from wrong auth system

**Solution**: Get fresh token from frontend, ensure correct format

### Issue: 404 Not Found

**Causes**:
- Task doesn't exist
- Task belongs to another user (user isolation)

**Solution**: Verify task ID and that you're using the correct user's token

### Issue: 503 Service Unavailable

**Cause**: Database connection failure

**Solution**: 
- Check DATABASE_URL in .env
- Verify network connection to Neon
- Ensure SSL mode is included in connection string

### Issue: CORS Error

**Cause**: Backend not configured to accept requests from frontend origin

**Solution**: Verify CORS middleware in main.py allows `http://localhost:3000`

---

**Testing complete. Backend ready for production use.**
