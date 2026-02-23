import { User, SignInRequest, SignUpRequest, AuthResponse } from '@/types';
import { MOCK_USER, MOCK_TOKEN } from './mock-data';

/**
 * Mock authentication functions
 * 
 * These are placeholders for Better Auth integration.
 * Currently using mock data and localStorage for session management.
 */

const SESSION_KEY = 'todoapp_session';

/**
 * Validate email format
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password (min 6 characters)
 */
function isValidPassword(password: string): boolean {
  return password.length >= 6;
}

/**
 * Mock signin function
 * 
 * @param email - User email
 * @param password - User password
 * @returns AuthResponse with user and token
 */
export async function signin({ email, password }: SignInRequest): Promise<AuthResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Basic validation
  if (!isValidEmail(email)) {
    throw new Error('Invalid email format');
  }

  if (!isValidPassword(password)) {
    throw new Error('Password must be at least 6 characters');
  }

  // Mock successful authentication
  const response: AuthResponse = {
    user: {
      id: MOCK_USER.id,
      name: MOCK_USER.name,
      email: email,
      avatar: MOCK_USER.avatar,
    },
    token: MOCK_TOKEN,
    expires_in: 3600, // 1 hour
  };

  // Store session in localStorage
  localStorage.setItem(SESSION_KEY, JSON.stringify(response));

  return response;
}

/**
 * Mock signup function
 * 
 * @param name - User name
 * @param email - User email
 * @param password - User password
 * @returns AuthResponse with user and token
 */
export async function signup({ name, email, password }: SignUpRequest): Promise<AuthResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Validation
  if (!name || name.trim().length < 2) {
    throw new Error('Name must be at least 2 characters');
  }

  if (!isValidEmail(email)) {
    throw new Error('Invalid email format');
  }

  if (!isValidPassword(password)) {
    throw new Error('Password must be at least 6 characters');
  }

  // Mock successful registration
  const response: AuthResponse = {
    user: {
      id: MOCK_USER.id,
      name: name.trim(),
      email: email,
      avatar: undefined,
    },
    token: MOCK_TOKEN,
    expires_in: 3600, // 1 hour
  };

  // Store session in localStorage
  localStorage.setItem(SESSION_KEY, JSON.stringify(response));

  return response;
}

/**
 * Sign out function
 * Clears session from localStorage
 */
export function signout(): void {
  localStorage.removeItem(SESSION_KEY);
}

/**
 * Get current session from localStorage
 * 
 * @returns AuthResponse | null
 */
export function getSession(): AuthResponse | null {
  try {
    const session = localStorage.getItem(SESSION_KEY);
    if (!session) {
      return null;
    }
    return JSON.parse(session);
  } catch {
    return null;
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return getSession() !== null;
}

/**
 * Get current user from session
 */
export function getCurrentUser(): User | null {
  const session = getSession();
  return session?.user || null;
}

/**
 * Get auth token from session
 */
export function getToken(): string | null {
  const session = getSession();
  return session?.token || null;
}
