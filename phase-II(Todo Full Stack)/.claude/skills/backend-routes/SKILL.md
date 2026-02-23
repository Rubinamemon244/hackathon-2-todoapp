---
name: backend-routes
description: Build backend APIs by generating routes, handling requests/responses, and connecting to databases.
---

# Backend API Development

## Instructions

1. **Route creation**
   - Define RESTful endpoints (GET, POST, PUT, DELETE)
   - Use clear and consistent URL naming
   - Group routes by resource

2. **Request & response handling**
   - Validate request body, params, and query
   - Handle success and error responses
   - Return proper HTTP status codes

3. **Database integration**
   - Connect to database (SQL / NoSQL)
   - Perform CRUD operations
   - Use models or schemas for data consistency

## Best Practices
- Follow REST API standards
- Use async/await for database operations
- Centralize error handling
- Keep controllers thin and reusable
- Secure routes with authentication & validation

## Example Structure
```js
// routes/user.routes.js
import express from "express";
import { getUsers, createUser } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/users", getUsers);
router.post("/users", createUser);

export default router;
