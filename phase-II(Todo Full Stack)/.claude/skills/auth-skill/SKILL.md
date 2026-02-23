---
name: auth-skill
description: Implement secure authentication systems including signup, signin, password hashing, JWT tokens, and Better Auth integration.
---

# Authentication Skill

## Instructions

1. **User Registration (Signup)**
   - Validate user input (email, password)
   - Hash passwords before storing
   - Prevent duplicate accounts
   - Store user securely in database

2. **User Login (Signin)**
   - Verify credentials
   - Compare hashed passwords
   - Handle invalid login attempts
   - Return authentication token on success

3. **Password Security**
   - Use strong hashing algorithms (bcrypt / argon2)
   - Apply salt to passwords
   - Never store plain-text passwords
   - Enforce password strength rules

4. **JWT Authentication**
   - Generate JWT tokens on login
   - Include user ID and roles in payload
   - Set token expiration
   - Verify token on protected routes

5. **Better Auth Integration**
   - Configure Better Auth provider
   - Enable email/password or OAuth flows
   - Handle session management
   - Sync user data with application backend

## Best Practices
- Use HTTPS for all auth routes
- Rotate JWT secrets periodically
- Keep tokens short-lived
- Store tokens securely (HTTP-only cookies)
- Implement logout and token invalidation
- Add rate limiting for auth endpoints

## Example Flow
```text
User Signup → Password Hashing → Save User
User Signin → Verify Password → Generate JWT
Client Requests → Attach JWT → Protected Routes
