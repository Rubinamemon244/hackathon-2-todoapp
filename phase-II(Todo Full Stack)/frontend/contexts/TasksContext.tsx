'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task, CreateTaskRequest, UpdateTaskRequest } from '@/types';
import {
  listTasks as listTasksAPI,
  createTask as createTaskAPI,
  updateTask as updateTaskAPI,
  deleteTask as deleteTaskAPI,
  toggleComplete as toggleCompleteAPI,
} from '@/lib/api';

interface TasksContextType {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  filter: 'all' | 'pending' | 'completed';
  sortBy: 'created' | 'title';
  setFilter: (filter: 'all' | 'pending' | 'completed') => void;
  setSortBy: (sortBy: 'created' | 'title') => void;
  addTask: (data: CreateTaskRequest) => Promise<void>;
  updateTask: (id: number, data: UpdateTaskRequest) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  toggleComplete: (id: number) => Promise<void>;
  refreshTasks: () => Promise<void>;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

interface TasksProviderProps {
  children: ReactNode;
}

export function TasksProvider({ children }: TasksProviderProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilterState] = useState<'all' | 'pending' | 'completed'>('all');
  const [sortBy, setSortByState] = useState<'created' | 'title'>('created');

  /**
   * Load tasks from API on mount
   */
  useEffect(() => {
    loadTasks();
  }, []);

  /**
   * Load tasks from API with current filter and sort
   */
  const loadTasks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const loadedTasks = await listTasksAPI({ status: filter, sort: sortBy });
      setTasks(loadedTasks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Refresh tasks (alias for loadTasks)
   */
  const refreshTasks = async () => {
    await loadTasks();
  };

  /**
   * Set filter and reload tasks
   */
  const setFilter = (newFilter: 'all' | 'pending' | 'completed') => {
    setFilterState(newFilter);
    loadTasks();
  };

  /**
   * Set sort and reload tasks
   */
  const setSortBy = (newSortBy: 'created' | 'title') => {
    setSortByState(newSortBy);
    loadTasks();
  };

  /**
   * Add a new task
   */
  const addTask = async (data: CreateTaskRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const newTask = await createTaskAPI(data);
      setTasks((prev) => [newTask, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Update an existing task
   */
  const updateTask = async (id: number, data: UpdateTaskRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const updatedTask = await updateTaskAPI(id, data);
      setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Delete a task
   */
  const deleteTask = async (id: number) => {
    setIsLoading(true);
    setError(null);
    try {
      await deleteTaskAPI(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Toggle task completion status
   */
  const toggleComplete = async (id: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const updatedTask = await toggleCompleteAPI(id);
      setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const value: TasksContextType = {
    tasks,
    isLoading,
    error,
    filter,
    sortBy,
    setFilter,
    setSortBy,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    refreshTasks,
  };

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

/**
 * Use tasks context
 * 
 * @returns Tasks context value
 * @throws Error if used outside TasksProvider
 */
export function useTasks(): TasksContextType {
  const context = useContext(TasksContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
}
