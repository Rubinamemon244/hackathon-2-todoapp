'use client';

import React, { ReactNode } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { TasksProvider } from '@/contexts/TasksContext';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TasksProvider>
          {children}
        </TasksProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
