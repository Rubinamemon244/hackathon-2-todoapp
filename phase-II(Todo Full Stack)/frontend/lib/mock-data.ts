import { Task, User } from '@/types';

/**
 * Mock tasks data for development and demo
 * Matches the constitution API contract
 */
export const MOCK_TASKS: Task[] = [
  {
    id: 1,
    user_id: 'user-1',
    title: 'Design landing page',
    description: 'Create stunning hero section with gradient background and animated CTA buttons',
    completed: true,
    created_at: '2026-02-18T08:00:00Z',
    updated_at: '2026-02-18T12:00:00Z',
  },
  {
    id: 2,
    user_id: 'user-1',
    title: 'Implement glassmorphism cards',
    description: 'Use backdrop-blur and semi-transparent backgrounds for premium look',
    completed: false,
    created_at: '2026-02-18T14:00:00Z',
    updated_at: '2026-02-18T14:00:00Z',
  },
  {
    id: 3,
    user_id: 'user-1',
    title: 'Add micro-animations',
    description: 'Hover effects, button shines, checkmark animations with Framer Motion',
    completed: false,
    created_at: '2026-02-19T09:00:00Z',
    updated_at: '2026-02-19T09:00:00Z',
  },
  {
    id: 4,
    user_id: 'user-1',
    title: 'Setup responsive navigation',
    description: 'Sidebar for desktop, bottom nav for mobile with smooth transitions',
    completed: false,
    created_at: '2026-02-19T10:00:00Z',
    updated_at: '2026-02-19T10:00:00Z',
  },
  {
    id: 5,
    user_id: 'user-1',
    title: 'Implement dark mode toggle',
    description: 'Theme switcher with localStorage persistence and smooth color transitions',
    completed: false,
    created_at: '2026-02-19T11:00:00Z',
    updated_at: '2026-02-19T11:00:00Z',
  },
];

/**
 * Mock user for development and demo
 */
export const MOCK_USER: User = {
  id: 'user-1',
  name: 'Demo User',
  email: 'demo@example.com',
  avatar: undefined,
};

/**
 * Mock JWT token (placeholder for Better Auth integration)
 */
export const MOCK_TOKEN = 'mock-jwt-token-will-replace-with-real-better-auth';

/**
 * Get mock tasks filtered by status
 */
export function getMockTasksByStatus(status: 'all' | 'pending' | 'completed'): Task[] {
  if (status === 'all') {
    return MOCK_TASKS;
  }
  const completed = status === 'completed';
  return MOCK_TASKS.filter((task) => task.completed === completed);
}

/**
 * Get mock task by ID
 */
export function getMockTaskById(id: number): Task | undefined {
  return MOCK_TASKS.find((task) => task.id === id);
}
