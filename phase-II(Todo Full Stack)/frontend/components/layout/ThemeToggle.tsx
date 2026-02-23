'use client';

import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

/**
 * ThemeToggle Component
 * 
 * Sun/moon icon button for switching between dark and light modes
 * Features: smooth icon transition, gradient hover, accessible
 */
export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { mode, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      className={`
        relative w-12 h-12 rounded-xl
        flex items-center justify-center
        bg-white/5 hover:bg-white/10
        border border-white/10 hover:border-white/20
        transition-all duration-300
        hover:scale-110 active:scale-90
        ${className}
      `}
      aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
    >
      {/* Icon transition */}
      <div className="relative w-6 h-6">
        {/* Sun Icon */}
        <div
          className={`absolute inset-0 transition-all duration-300 ${
            mode === 'dark' ? 'rotate-90 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'
          }`}
        >
          <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>

        {/* Moon Icon */}
        <div
          className={`absolute inset-0 transition-all duration-300 ${
            mode === 'light' ? '-rotate-90 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'
          }`}
        >
          <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </div>
      </div>

      {/* Gradient glow on hover */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/20 via-indigo-500/20 to-blue-600/20 opacity-0 hover:opacity-100 transition-opacity duration-300 -z-10" />
    </button>
  );
}
