---
name: database-skill
description: Design scalable databases with proper tables, migrations, and schemas. Use for backend and full-stack applications.
---

# Database Design & Management

## Instructions

1. **Schema Design**
   - Identify entities and relationships
   - Normalize data (avoid redundancy)
   - Choose appropriate data types
   - Define primary and foreign keys

2. **Table Creation**
   - Use clear and consistent naming
   - Add constraints (NOT NULL, UNIQUE)
   - Index frequently queried columns
   - Separate concerns across tables

3. **Migrations**
   - Create versioned migrations
   - Keep migrations reversible (up & down)
   - Never edit old migrations in production
   - Test migrations before deploying

## Best Practices
- Follow naming conventions (snake_case or camelCase consistently)
- Avoid over-normalization
- Use migrations instead of manual DB changes
- Plan for scalability and future changes
- Always back up data before schema updates

## Example Structure
```sql
-- users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- migration example
ALTER TABLE users
ADD COLUMN is_active BOOLEAN DEFAULT true;
