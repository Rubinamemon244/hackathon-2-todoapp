'use client';

import React, { ButtonHTMLAttributes, ReactNode } from 'react';

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: ReactNode;
}

/**
 * GradientButton Component
 * 
 * Premium animated button with gradient flow effect on hover
 * Features: scale animation, shine effect, icon rotation
 */
export function GradientButton({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  className = '',
  disabled,
  ...props
}: GradientButtonProps) {
  // Size variants
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  // Style variants
  const variantClasses = {
    primary: 'bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-600 text-white hover:from-violet-500 hover:via-indigo-400 hover:to-blue-500',
    secondary: 'bg-gradient-to-r from-gray-700 to-gray-600 text-white hover:from-gray-600 hover:to-gray-500',
    outline: 'bg-transparent border-2 border-violet-500 text-violet-400 hover:bg-violet-500/10',
  };

  return (
    <button
      className={`
        relative overflow-hidden
        font-semibold rounded-xl
        transition-all duration-300 ease-in-out
        hover:scale-105
        active:scale-98
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-gray-900
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* Gradient flow animation overlay */}
      <span className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-white/10 to-violet-600/0 bg-[length:200%_200%] animate-gradient-flow opacity-0 hover:opacity-100 transition-opacity duration-300" />
      
      {/* Content */}
      <span className="relative flex items-center justify-center gap-2">
        {isLoading ? (
          <>
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Loading...</span>
          </>
        ) : (
          <>
            {icon && (
              <span className="transition-transform duration-300 hover:rotate-15 inline-block">
                {icon}
              </span>
            )}
            {children}
          </>
        )}
      </span>
    </button>
  );
}
