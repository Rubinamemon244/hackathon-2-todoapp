'use client';

import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
  message?: string;
}

/**
 * LoadingSpinner Component
 * 
 * Gradient rotating spinner for loading states
 * Features: backdrop blur, smooth rotation, optional message
 */
export function LoadingSpinner({
  size = 'md',
  fullScreen = false,
  message,
}: LoadingSpinnerProps) {
  // Size variants
  const sizeClasses = {
    sm: 'w-8 h-8 border-2',
    md: 'w-12 h-12 border-3',
    lg: 'w-16 h-16 border-4',
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* Rotating gradient spinner */}
      <div className={`relative ${sizeClasses[size]} animate-spin`}>
        {/* Outer gradient ring */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-600 bg-[length:200%_200%] animate-gradient-flow blur-sm opacity-50" />
        
        {/* Inner spinner */}
        <div className="relative w-full h-full rounded-full border-t-violet-500 border-r-indigo-500 border-b-blue-500 border-l-transparent" />
      </div>

      {/* Message */}
      {message && (
        <p className="text-gray-400 text-sm opacity-100">
          {message}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 backdrop-blur-xl">
        {spinner}
      </div>
    );
  }

  return spinner;
}

/**
 * LoadingOverlay Component
 * 
 * Full-screen loading overlay with blur effect
 */
export function LoadingOverlay({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="glass p-8 rounded-2xl opacity-100 scale-100">
        <LoadingSpinner size="lg" message={message} />
      </div>
    </div>
  );
}

/**
 * Skeleton Component
 * 
 * Gradient skeleton for loading placeholders
 */
export function Skeleton({
  className = '',
  variant = 'text',
}: {
  className?: string;
  variant?: 'text' | 'card' | 'circle' | 'rect';
}) {
  const variantClasses = {
    text: 'h-4 rounded',
    card: 'h-32 rounded-xl',
    circle: 'h-16 w-16 rounded-full',
    rect: 'h-24 rounded-lg',
  };

  return (
    <div className={`bg-gradient-to-r from-violet-600/20 via-indigo-500/20 to-blue-600/20 bg-[length:200%_200%] animate-gradient-flow ${variantClasses[variant]} ${className} animate-pulse`} />
  );
}
