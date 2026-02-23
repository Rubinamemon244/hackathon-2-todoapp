import {
  Task,
  TaskResponse,
  CreateTaskRequest,
  UpdateTaskRequest,
  ListTasksParams,
} from '@/types';
import { MOCK_TASKS, MOCK_USER } from './mock-data';

/**
 * Mock API implementation for frontend development
 * 
 * All methods simulate async API calls with artificial delay
 * Will be replaced with real fetch() calls after backend integration
 */

// Artificial delay for realistic loading states (100-300ms)
const mockDelay = () => new Promise((resolve) => setTimeout(resolve, 200));

// In-memory task store (initialized with mock data)
let tasks: Task[] = [...MOCK_TASKS];
let nextId = Math.max(...tasks.map((t) => t.id)) + 1;

/**
 * GET /api/tasks
 * List tasks for current user with optional filtering and sorting
 */
export async function listTasks(params: ListTasksParams): Promise<TaskResponse[]> {
  await mockDelay();

  let result = [...tasks];

  // Filter by status
  if (params.status === 'pending') {
    result = result.filter((task) => !task.completed);
  } else if (params.status === 'completed') {
    result = result.filter((task) => task.completed);
  }

  // Sort
  if (params.sort === 'title') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    // Default: sort by created_at (newest first)
    result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  return result;
}

/**
 * POST /api/tasks
 * Create a new task (auto-assigns user_id from JWT)
 */
export async function createTask(data: CreateTaskRequest): Promise<TaskResponse> {
  await mockDelay();

  const newTask: Task = {
    id: nextId++,
    user_id: MOCK_USER.id,
    title: data.title,
    description: data.description || null,
    completed: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  tasks.push(newTask);
  return newTask;
}

/**
 * GET /api/tasks/:id
 * Get single task by ID (404 if not found or not mine)
 */
export async function getTask(id: number): Promise<TaskResponse> {
  await mockDelay();

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    throw new Error('Task not found');
  }

  if (task.user_id !== MOCK_USER.id) {
    throw new Error('Forbidden');
  }

  return task;
}

/**
 * PUT /api/tasks/:id
 * Update task (partial updates allowed)
 */
export async function updateTask(id: number, data: UpdateTaskRequest): Promise<TaskResponse> {
  await mockDelay();

  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    throw new Error('Task not found');
  }

  if (tasks[index].user_id !== MOCK_USER.id) {
    throw new Error('Forbidden');
  }

  const updatedTask: Task = {
    ...tasks[index],
    title: data.title ?? tasks[index].title,
    description: data.description ?? tasks[index].description,
    completed: data.completed ?? tasks[index].completed,
    updated_at: new Date().toISOString(),
  };

  tasks[index] = updatedTask;
  return updatedTask;
}

/**
 * DELETE /api/tasks/:id
 * Delete task (only if owned by current user)
 */
export async function deleteTask(id: number): Promise<void> {
  await mockDelay();

  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    throw new Error('Task not found');
  }

  if (tasks[index].user_id !== MOCK_USER.id) {
    throw new Error('Forbidden');
  }

  tasks.splice(index, 1);
}

/**
 * PATCH /api/tasks/:id/complete
 * Toggle task completion status
 */
export async function toggleComplete(id: number): Promise<TaskResponse> {
  await mockDelay();

  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    throw new Error('Task not found');
  }

  if (tasks[index].user_id !== MOCK_USER.id) {
    throw new Error('Forbidden');
  }

  const updatedTask: Task = {
    ...tasks[index],
    completed: !tasks[index].completed,
    updated_at: new Date().toISOString(),
  };

  tasks[index] = updatedTask;
  return updatedTask;
}


