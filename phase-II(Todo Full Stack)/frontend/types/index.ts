/**
 * API Type Definitions for Premium Frontend UI
 * 
 * These types match the Phase II Constitution REST API contract.
 * Currently used for mock data - will be used for real API calls after backend integration.
 */

// ============================================================================
// Core Entities
// ============================================================================

/**
 * Task entity matching constitution schema
 */
export interface Task {
  id: number;
  user_id: string;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;  // ISO 8601 datetime
  updated_at: string;  // ISO 8601 datetime
}

/**
 * User entity (simplified for frontend mock)
 * Full user schema managed by Better Auth
 */
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// ============================================================================
// Request/Response Types
// ============================================================================

/**
 * POST /api/tasks - Create task request body
 */
export interface CreateTaskRequest {
  title: string;        // Required, min 3 chars, max 200
  description?: string; // Optional, max 1000 chars
}

/**
 * PUT /api/tasks/:id - Update task request body
 * All fields optional for partial updates
 */
export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}

/**
 * GET /api/tasks - Query parameters
 */
export interface ListTasksParams {
  status?: 'all' | 'pending' | 'completed';
  sort?: 'created' | 'title';
}

/**
 * Standard API response wrapper for single task
 */
export interface TaskResponse {
  id: number;
  user_id: string;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

/**
 * Standard API response wrapper for multiple tasks
 */
export interface TasksResponse {
  tasks: TaskResponse[];
  total: number;
  filter?: 'all' | 'pending' | 'completed';
  sort?: 'created' | 'title';
}

// ============================================================================
// Authentication Types (Better Auth Integration)
// ============================================================================

/**
 * Sign in request
 */
export interface SignInRequest {
  email: string;
  password: string;
}

/**
 * Sign up request
 */
export interface SignUpRequest {
  name: string;
  email: string;
  password: string;
}

/**
 * Authentication response from Better Auth
 */
export interface AuthResponse {
  user: User;
  token: string;        // JWT token
  expires_in: number;   // Seconds until expiry
}

/**
 * JWT token payload structure (decoded)
 */
export interface JWTPayload {
  sub: string;          // User ID
  iat: number;          // Issued at timestamp
  exp: number;          // Expiry timestamp
  iss?: string;         // Issuer
  aud?: string;         // Audience
}

// ============================================================================
// Error Types
// ============================================================================

/**
 * Standard API error response
 */
export interface APIError {
  status: number;       // HTTP status code
  message: string;      // Human-readable message
  code: string;         // Machine-readable error code
  details?: Record<string, string>; // Field-specific errors
}

/**
 * Error codes matching constitution
 */
export type ErrorCode =
  | 'UNAUTHORIZED'      // 401 - No/invalid token
  | 'FORBIDDEN'         // 403 - Valid token, wrong user
  | 'NOT_FOUND'         // 404 - Task doesn't exist or not mine
  | 'VALIDATION_ERROR'  // 400 - Invalid request data
  | 'SERVER_ERROR';     // 500 - Internal server error

// ============================================================================
// LocalStorage Keys
// ============================================================================

export const STORAGE_KEYS = {
  TASKS: 'todoapp_tasks',
  SESSION: 'todoapp_session',
  THEME: 'todoapp_theme',
} as const;
