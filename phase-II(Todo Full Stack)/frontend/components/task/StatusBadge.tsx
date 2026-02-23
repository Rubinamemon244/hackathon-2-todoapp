'use client';

import React from 'react';

interface StatusBadgeProps {
  completed: boolean;
  className?: string;
}

/**
 * StatusBadge Component
 * 
 * Rounded badge showing task completion status
 * Features: gradient bg, animated color transition, smooth hover
 */
export function StatusBadge({ completed, className = '' }: StatusBadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold
        transition-transform duration-300 hover:scale-105
        ${completed
          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
          : 'bg-gradient-to-r from-gray-500 to-gray-600 text-white'
        }
        ${className}
      `}
    >
      {completed ? (
        <>
          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Completed
        </>
      ) : (
        <>
          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
          Pending
        </>
      )}
    </span>
  );
}
