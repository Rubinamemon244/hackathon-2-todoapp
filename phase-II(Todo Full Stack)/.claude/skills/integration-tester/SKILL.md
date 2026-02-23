---
name: integration-tester
description: Validate end-to-end integration between frontend, backend, authentication, and database to ensure the system works as a cohesive whole.
---

# Integration Testing

## Instructions

1. **End-to-End Flow Validation**
   - Test complete user journeys (signup → login → CRUD tasks → logout)
   - Verify frontend ↔ backend ↔ database communication
   - Ensure Better Auth JWT is correctly issued and consumed by backend

2. **API Integration**
   - Validate REST endpoints with authenticated requests
   - Verify Authorization: Bearer <token> is attached on frontend requests
   - Ensure correct HTTP status codes (200, 201, 401, 403, 404, 422)
   - Confirm request/response schemas match spec

3. **Authentication & Security Checks**
   - Verify JWT signature validation on backend
   - Confirm expired/invalid tokens are rejected (401)
   - Ensure URL user_id matches JWT user_id (403 on mismatch)
   - Validate user isolation (no cross-user data access)

4. **Data Consistency & Persistence**
   - Confirm tasks persist in Neon PostgreSQL across sessions
   - Validate create/update/delete reflects correctly in UI
   - Ensure no stale or cached data after mutations
   - Verify database state matches API responses

5. **Failure & Edge Case Testing**
   - Test behavior with missing tokens
   - Test invalid payloads (422)
   - Test non-existent task IDs (404)
   - Test backend downtime / API error handling in UI

## Best Practices
- Follow spec-driven acceptance criteria strictly
- Test happy paths and failure paths
- Validate each spec (Spec 1, Spec 2, Spec 3) together, not in isolation
- Keep test cases small and reproducible
- Log reproduction steps for any failure
- Avoid testing implementation details; test behavior and contracts
- Use consistent test users and data cleanup strategy

## Example Test Flow
```text
1. Create test user via frontend signup
2. Login and capture JWT token
3. Call GET /api/{user_id}/tasks with token → expect 200 + empty list
4. Call POST /api/{user_id}/tasks with token → expect 201
5. Refresh UI → task appears
6. Call PATCH /api/{user_id}/tasks/{id}/complete → expect 200
7. Logout → try API call → expect 401
8. Login as another user → ensure tasks are not visible
