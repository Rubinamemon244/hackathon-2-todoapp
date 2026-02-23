'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';
import { StatusBadge } from './StatusBadge';
import { Task } from '@/types';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: number) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

/**
 * TaskCard Component
 * 
 * Glassmorphism card displaying a single task
 * Features: hover lift effect, gradient border glow, checkbox animation, edit/delete icons
 */
export function TaskCard({ task, onToggleComplete, onEdit, onDelete }: TaskCardProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCheckboxClick = () => {
    onToggleComplete(task.id);
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    await onDelete(task.id);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <>
      {!isDeleting ? (
        <div className="opacity-100">
          <GlassCard padding="none" className="group relative">
            {/* Delete Confirmation Overlay */}
            {showDeleteConfirm && (
              <div className="absolute inset-0 z-20 bg-gray-950/90 backdrop-blur-sm rounded-2xl flex items-center justify-center p-4 opacity-100">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center scale-100">
                    <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold mb-4">Delete this task?</p>
                  <div className="flex gap-2 justify-center">
                    <GradientButton variant="outline" size="sm" onClick={cancelDelete}>
                      Cancel
                    </GradientButton>
                    <GradientButton variant="primary" size="sm" onClick={confirmDelete} className="bg-gradient-to-r from-red-600 to-red-500">
                      Delete
                    </GradientButton>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-start gap-4 p-4">
              {/* Custom Checkbox */}
              <button
                onClick={handleCheckboxClick}
                className={`flex-shrink-0 w-6 h-6 mt-1 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover:scale-125 active:scale-90 ${
                  task.completed ? 'bg-green-500 border-green-500' : 'border-white/30 hover:border-white/50'
                }`}
                title="Mark task complete"
              >
                {task.completed && (
                  <svg className="w-4 h-4 text-white scale-100" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Title */}
                <h3
                  className={`text-lg font-semibold mb-1 transition-all duration-300 ${
                    task.completed ? 'text-gray-400 line-through' : 'text-white'
                  }`}
                >
                  {task.title}
                </h3>

                {/* Description */}
                {task.description && (
                  <p className={`text-sm mb-3 transition-all duration-300 ${
                    task.completed ? 'text-gray-500' : 'text-gray-300'
                  }`}>
                    {task.description.length > 100
                      ? `${task.description.substring(0, 100)}...`
                      : task.description}
                  </p>
                )}
              </div>

              {/* Action Icons */}
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={() => onEdit(task)}
                  className="p-2 rounded-lg hover:bg-violet-500/20 hover:scale-125 active:scale-90 transition-all"
                  title="Edit task"
                >
                  <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>

                <button
                  onClick={handleDeleteClick}
                  className="p-2 rounded-lg hover:bg-red-500/20 hover:scale-125 active:scale-90 transition-all"
                  title="Delete task"
                >
                  <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Meta bar at bottom */}
            <div className="px-4 pb-4 flex items-center justify-between">
              <StatusBadge completed={task.completed} />
              <span className="text-xs text-gray-500">
                {new Date(task.created_at).toLocaleDateString()}
              </span>
            </div>
          </GlassCard>
        </div>
      ) : null}
    </>
  );
}
