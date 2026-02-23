'use client';

import React, { ReactNode, HTMLAttributes } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

/**
 * GlassCard Component
 * 
 * Premium glassmorphism card with backdrop blur
 * Features: hover lift effect, gradient border glow, smooth transitions
 */
export function GlassCard({
  children,
  className = '',
  hover = true,
  padding = 'md',
  ...props
}: GlassCardProps) {
  // Padding variants
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={`
        relative overflow-hidden
        backdrop-blur-xl
        bg-white/10
        border border-white/20
        shadow-2xl
        rounded-2xl
        ${paddingClasses[padding]}
        ${hover ? 'transition-all duration-300 ease-out hover:translate-y-[-4px] hover:shadow-[0_20px_60px_-15px_rgba(124,58,237,0.3)] hover:border-white/30' : ''}
        group
        ${className}
      `}
      {...props}
    >
      {/* Gradient border glow effect on hover */}
      {hover && (
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-600/20 via-indigo-500/20 to-blue-600/20 blur-xl" />
        </div>
      )}
      
      {/* Subtle shine effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
