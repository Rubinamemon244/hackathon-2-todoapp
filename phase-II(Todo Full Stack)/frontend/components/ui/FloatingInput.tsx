'use client';

import React, { InputHTMLAttributes, useState, forwardRef } from 'react';

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

/**
 * FloatingInput Component
 * 
 * Modern input with floating label animation
 * Features: focus ring gradient, error state, icon support
 */
export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ label, error, icon, className = '', type = 'text', ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      props.onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      setHasValue(e.target.value.length > 0);
      props.onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(e.target.value.length > 0);
      props.onChange?.(e);
    };

    // Label position based on focus or value
    const labelPosition = isFocused || hasValue
      ? 'translate-y-[-28px] scale-90 text-violet-400'
      : 'translate-y-0 scale-100 text-gray-400';

    return (
      <div className={`relative ${className}`}>
        {/* Input field */}
        <div className="relative">
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              {icon}
            </div>
          )}
          
          <input
            ref={ref}
            type={type}
            className={`
              w-full px-4 py-3.5
              ${icon ? 'pl-12' : ''}
              bg-white/5
              border-2
              rounded-xl
              text-white
              placeholder-transparent
              transition-all duration-300 ease-out
              focus:outline-none
              ${error
                ? 'border-red-500 focus:border-red-400 focus:ring-2 focus:ring-red-500/20'
                : 'border-white/10 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20'
              }
              hover:border-white/20
            `}
            placeholder={label}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            {...props}
          />

          {/* Floating label */}
          <label
            className={`
              absolute left-4 ${icon ? 'pl-12' : ''}
              pointer-events-none
              transition-all duration-300 ease-out
              origin-left
              ${labelPosition}
            `}
          >
            {label}
          </label>
        </div>

        {/* Error message */}
        {error && (
          <p className="mt-2 text-sm text-red-400 flex items-center gap-1 opacity-100">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
      </div>
    );
  }
);

FloatingInput.displayName = 'FloatingInput';
