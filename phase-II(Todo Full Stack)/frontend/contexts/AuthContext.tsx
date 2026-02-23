'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, SignInRequest, SignUpRequest } from '@/types';
import { signin as signinApi, signup as signupApi, signout as signoutApi, getSession, getCurrentUser } from '@/lib/auth';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signin: (data: SignInRequest) => Promise<void>;
  signup: (data: SignUpRequest) => Promise<void>;
  signout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load session from localStorage on mount
  useEffect(() => {
    try {
      const session = getSession();
      if (session) {
        setUser(session.user);
        setToken(session.token);
      }
    } catch {
      // Ignore errors
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Sign in with email and password
   */
  const signin = async (data: SignInRequest) => {
    setIsLoading(true);
    try {
      const response = await signinApi(data);
      setUser(response.user);
      setToken(response.token);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Sign up with name, email, and password
   */
  const signup = async (data: SignUpRequest) => {
    setIsLoading(true);
    try {
      const response = await signupApi(data);
      setUser(response.user);
      setToken(response.token);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Sign out and clear session
   */
  const signout = () => {
    signoutApi();
    setUser(null);
    setToken(null);
  };

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    isAuthenticated: user !== null,
    signin,
    signup,
    signout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Use auth context
 * 
 * @returns Auth context value
 * @throws Error if used outside AuthProvider
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
