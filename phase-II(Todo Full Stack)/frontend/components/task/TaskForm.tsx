'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';
import { FloatingInput } from '@/components/ui/FloatingInput';
import { Task } from '@/types';

interface TaskFormProps {
  onAddTask: (data: { title: string; description?: string }) => Promise<void>;
}

/**
 * TaskForm Component
 * 
 * Form for adding new tasks with floating label inputs
 * Features: validation, clear form on success, animated submit button
 */
export function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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

    setIsSubmitting(true);
    try {
      await onAddTask({
        title: title.trim(),
        description: description.trim() || undefined,
      });
      // Clear form on success
      setTitle('');
      setDescription('');
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add task');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <GlassCard padding="md" className="mb-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title input */}
        <FloatingInput
          label="Task Title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={error}
          maxLength={200}
        />

        {/* Description input */}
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

        {/* Submit button */}
        <div className="flex justify-end">
          <GradientButton
            type="submit"
            isLoading={isSubmitting}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            }
          >
            Add Task
          </GradientButton>
        </div>
      </form>
    </GlassCard>
  );
}
