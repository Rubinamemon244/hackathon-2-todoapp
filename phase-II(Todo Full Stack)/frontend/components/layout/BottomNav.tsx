'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';

interface BottomNavProps {
  filter: 'all' | 'pending' | 'completed';
  onFilterChange: (filter: 'all' | 'pending' | 'completed') => void;
}

/**
 * BottomNav Component
 * 
 * Mobile-only bottom navigation bar
 * Features: icons + labels, gradient active state, fixed position
 */
export function BottomNav({ filter, onFilterChange }: BottomNavProps) {
  const pathname = usePathname();

  const navItems = [
    { label: 'All', value: 'all' as const, icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
    { label: 'Pending', value: 'pending' as const, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { label: 'Done', value: 'completed' as const, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-950/90 backdrop-blur-xl border-t border-white/10 px-4 py-3 z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <button
            key={item.value}
            onClick={() => onFilterChange(item.value)}
            className={`
              flex flex-col items-center gap-1 px-4 py-2 rounded-xl
              transition-all duration-300
              active:scale-90
              ${filter === item.value
                ? 'text-white'
                : 'text-gray-500'
              }
            `}
          >
            <div className={`
              w-10 h-10 rounded-xl flex items-center justify-center
              transition-all duration-300
              ${filter === item.value
                ? 'bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-600'
                : 'bg-white/5'
              }
            `}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
            </div>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}

        {/* Theme Toggle */}
        <ThemeToggle className="!w-10 !h-10" />
      </div>
    </nav>
  );
}
