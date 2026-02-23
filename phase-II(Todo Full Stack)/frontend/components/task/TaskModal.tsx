'use client';

import React, { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';
import { FloatingInput } from '@/components/ui/FloatingInput';
import { Task } from '@/types';

interface TaskModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { title: string; description?: string; completed?: boolean }) => Promise<void>;
}

/**
 * TaskModal Component
 * 
 * Modal overlay for editing task details
 * Features: blur overlay, pre-filled form, gradient animations, smooth transitions
 */
export function TaskModal({ task, isOpen, onClose, onSave }: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  // Populate form when task changes
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setCompleted(task.completed);
    }
  }, [task]);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setTitle('');
      setDescription('');
      setCompleted(false);
      setError('');
    }
  }, [isOpen]);

  const validateForm = () => {
    if (!title.trim()) {
      setError('Title is required');
      return false;
    }
    if (title.trim().length < 3) {
      setError('Title must be at least 3 characters');
      return false;
    }
    if (title.length > 200) {
      setError('Title must be less than 200 characters');
      return false;
    }
    if (description.length > 1000) {
      setError('Description must be less than 1000 characters');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSaving(true);
    try {
      await onSave({
        title: title.trim(),
        description: description.trim() || undefined,
        completed,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save task');
    } finally {
      setIsSaving(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm opacity-100"
          onClick={handleBackdropClick}
        >
          {/* Modal Content */}
          <div className="w-full max-w-lg scale-100 opacity-100">
            <GlassCard padding="lg" className="relative">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Header */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold gradient-text mb-1">
                  {task ? 'Edit Task' : 'New Task'}
                </h2>
                <p className="text-gray-400 text-sm">
                  {task ? 'Update your task details' : 'Create a new task to get started'}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Error Message */}
                {error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm opacity-100">
                    {error}
                  </div>
                )}

                {/* Title Input */}
                <FloatingInput
                  label="Task Title *"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  error={error}
                  maxLength={200}
                />

                {/* Description Input */}
                <FloatingInput
                  label="Description (optional)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength={1000}
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                />

                {/* Completed Toggle */}
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                  <button
                    type="button"
                    onClick={() => setCompleted(!completed)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-90 ${
                      completed ? 'bg-green-500 border-green-500' : 'border-white/30 hover:border-white/50'
                    }`}
                  >
                    {completed && (
                      <svg className="w-4 h-4 text-white scale-100" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                  <label className="text-white font-medium cursor-pointer flex-1">
                    Mark as {completed ? 'Completed' : 'Pending'}
                  </label>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    completed
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                      : 'bg-gradient-to-r from-gray-500 to-gray-600 text-white'
                  }`}>
                    {completed ? 'Done' : 'Todo'}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <GradientButton
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    className="flex-1"
                  >
                    Cancel
                  </GradientButton>
                  <GradientButton
                    type="submit"
                    isLoading={isSaving}
                    className="flex-1"
                    icon={
                      <svg
                        className={`w-5 h-5 ${isSaving ? 'animate-spin' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        {isSaving ? (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        )}
                      </svg>
                    }
                  >
                    {isSaving ? 'Saving...' : 'Save Changes'}
                  </GradientButton>
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      )}
    </>
  );
}
