/**
 * API Type Definitions for Premium Frontend UI
 * 
 * These types match the Phase II Constitution REST API contract.
 * Currently used for mock data - will be used for real API calls after backend integration.
 * 
 * @see {@link ../../../../.specify/memory/constitution.md#vi-rest-api-design}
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
// API Interface Definition
// 
 * This interface defines the contract for task operations.
 * Mock implementation now, real API calls after backend integration.
 */
export interface TaskAPI {
  /**
   * GET /api/tasks
   * List tasks for current user with optional filtering and sorting
   */
  listTasks(params: ListTasksParams): Promise<TaskResponse[]>;

  /**
   * POST /api/tasks
   * Create a new task (auto-assigns user_id from JWT)
   */
  createTask(data: CreateTaskRequest): Promise<TaskResponse>;

  /**
   * GET /api/tasks/:id
   * Get single task by ID (404 if not found or not mine)
   */
  getTask(id: number): Promise<TaskResponse>;

  /**
   * PUT /api/tasks/:id
   * Update task (partial updates allowed)
   */
  updateTask(id: number, data: UpdateTaskRequest): Promise<TaskResponse>;

  /**
   * DELETE /api/tasks/:id
   * Delete task (only if owned by current user)
   */
  deleteTask(id: number): Promise<void>;

  /**
   * PATCH /api/tasks/:id/complete
   * Toggle task completion status
   */
  toggleComplete(id: number): Promise<TaskResponse>;
}

// ============================================================================
// LocalStorage Keys
// 
 * Keys used for mock data persistence
 * Will be replaced by real API calls after backend integration
 */
export const STORAGE_KEYS = {
  TASKS: 'todoapp_tasks',
  SESSION: 'todoapp_session',
  THEME: 'todoapp_theme',
} as const;

// ============================================================================
// API Configuration
// ============================================================================

/**
 * API base URL configuration
 * Mock mode: uses in-memory data
 * Production: uses real backend
 */
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  TIMEOUT: 10000, // 10 seconds
  MOCK_MODE: process.env.NEXT_PUBLIC_MOCK_MODE === 'true',
  MOCK_DELAY: 200, // ms - artificial delay for realistic loading states
} as const;

/**
 * Headers required for authenticated requests
 */
export const getAuthHeaders = (token: string | null): HeadersInit => ({
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  ...(token && { 'Authorization': `Bearer ${token}` }),
});
