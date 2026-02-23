'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { BottomNav } from '@/components/layout/BottomNav';
import { TaskForm } from '@/components/task/TaskForm';
import { TaskList } from '@/components/task/TaskList';
import { TaskModal } from '@/components/task/TaskModal';
import { useTasks } from '@/contexts/TasksContext';
import { useAuth } from '@/contexts/AuthContext';
import { Task } from '@/types';

/**
 * Tasks Dashboard Page - User Story 2 (P1) 🎯 MVP
 * 
 * Main application screen with sidebar, task list, and filters
 * Features: responsive layout, filtering, sorting, CRUD operations, edit modal
 */
export default function TasksPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const {
    tasks,
    isLoading: tasksLoading,
    filter,
    sortBy,
    setFilter,
    setSortBy,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
  } = useTasks();

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/signin');
    }
  }, [authLoading, isAuthenticated, router]);

  // Show loading spinner while auth is checking
  if (authLoading || tasksLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-indigo-950 to-purple-950">
        <div className="w-16 h-16 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
      </div>
    );
  }

  // Show dashboard if authenticated
  const handleAddTask = async (data: { title: string; description?: string }) => {
    try {
      await addTask(data);
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  };

  const handleToggleComplete = async (id: number) => {
    try {
      await toggleComplete(id);
    } catch (error) {
      console.error('Failed to toggle task:', error);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingTask(null);
    setIsModalOpen(false);
  };

  const handleSaveTask = async (data: { title: string; description?: string; completed?: boolean }) => {
    if (editingTask) {
      try {
        await updateTask(editingTask.id, data);
        handleCloseModal();
      } catch (error) {
        console.error('Failed to update task:', error);
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
      } catch (error) {
        console.error('Failed to delete task:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-indigo-950 to-purple-950">
      {/* Desktop Sidebar */}
      <Sidebar filter={filter} onFilterChange={setFilter} />

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 backdrop-blur-xl bg-gray-950/50 border-b border-white/10 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                Welcome back, {user?.name?.split(' ')[0] || 'User'}!
              </h1>
              <p className="text-gray-400 text-sm">
                Manage your tasks and boost productivity
              </p>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-400 hidden sm:block">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'created' | 'title')}
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="created" className="bg-gray-900">Date Created</option>
                <option value="title" className="bg-gray-900">Title</option>
              </select>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 pb-24 md:pb-6">
          {/* Add Task Form */}
          <TaskForm onAddTask={handleAddTask} />

          {/* Task List */}
          <TaskList
            tasks={tasks}
            onToggleComplete={handleToggleComplete}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav filter={filter} onFilterChange={setFilter} />

      {/* Edit Task Modal */}
      <TaskModal
        task={editingTask}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
      />
    </div>
  );
}
