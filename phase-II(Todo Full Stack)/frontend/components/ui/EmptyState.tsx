'use client';

import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';

interface EmptyStateProps {
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/**
 * EmptyState Component
 * 
 * Beautiful empty state illustration with encouraging message
 * Features: gradient accent, animated icon, CTA button
 */
export function EmptyState({
  message = "No tasks yet — add one!",
  actionLabel = "Add Your First Task",
  onAction,
}: EmptyStateProps) {
  return (
    <GlassCard padding="lg" className="text-center py-16">
      {/* Animated illustration placeholder */}
      <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-violet-600/20 via-indigo-500/20 to-blue-600/20 rounded-full flex items-center justify-center scale-100">
        <svg
          className="w-12 h-12 text-violet-400 animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      </div>

      {/* Message */}
      <h3 className="text-xl font-semibold text-white mb-2 opacity-100">
        {message}
      </h3>

      <p className="text-gray-400 mb-8 max-w-sm mx-auto opacity-100">
        Start organizing your tasks and boost your productivity with our beautiful task manager.
      </p>

      {/* CTA Button */}
      {onAction && (
        <div className="opacity-100">
          <GradientButton onClick={onAction} icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          }>
            {actionLabel}
          </GradientButton>
        </div>
      )}
    </GlassCard>
  );
}
