import { useState, useCallback, useEffect } from 'react';
import { BaseTaskDTO, CreateTaskRequestDTO, UpdateTaskStatusRequestDTO, TaskListQueryDTO } from '../../../02-application/dtos/task.dto';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

interface UseTasksOptions {
  autoRefresh?: boolean;
  refreshInterval?: number;
}

interface UseTasksReturn {
  tasks: BaseTaskDTO[];
  loading: boolean;
  error: string | null;
  createTask: (request: CreateTaskRequestDTO) => Promise<BaseTaskDTO | null>;
  updateTaskStatus: (id: string, status: UpdateTaskStatusRequestDTO) => Promise<BaseTaskDTO | null>;
  completeTask: (id: string) => Promise<BaseTaskDTO | null>;
  cancelTask: (id: string) => Promise<BaseTaskDTO | null>;
  refreshTasks: (query?: TaskListQueryDTO) => Promise<void>;
  clearError: () => void;
}

export function useTasks(options: UseTasksOptions = {}): UseTasksReturn {
  const { autoRefresh = false, refreshInterval = 30000 } = options;
  
  const [tasks, setTasks] = useState<BaseTaskDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async (query?: TaskListQueryDTO) => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (query?.status) params.append('status', query.status);
      if (query?.limit) params.append('limit', query.limit.toString());
      if (query?.page) params.append('page', query.page.toString());
      if (query?.search) params.append('search', query.search);

      const response = await fetch(`${API_BASE_URL}/tasks?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setTasks(data.data.tasks || []);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch tasks';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(async (request: CreateTaskRequestDTO): Promise<BaseTaskDTO | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request)
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const newTask = data.data;
      setTasks(prev => [newTask, ...prev]);
      return newTask;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create task';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTaskStatus = useCallback(async (id: string, status: UpdateTaskStatusRequestDTO): Promise<BaseTaskDTO | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(status)
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const updatedTask = data.data;
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
      return updatedTask;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update task status';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const completeTask = useCallback(async (id: string): Promise<BaseTaskDTO | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}/complete`, {
        method: 'POST'
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const updatedTask = data.data;
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
      return updatedTask;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to complete task';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const cancelTask = useCallback(async (id: string): Promise<BaseTaskDTO | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}/cancel`, {
        method: 'POST'
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const updatedTask = data.data;
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
      return updatedTask;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to cancel task';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshTasks = useCallback(async (query?: TaskListQueryDTO) => {
    await fetchTasks(query);
  }, [fetchTasks]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    fetchTasks();
    
    if (autoRefresh) {
      const interval = setInterval(() => fetchTasks(), refreshInterval);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval, fetchTasks]);

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTaskStatus,
    completeTask,
    cancelTask,
    refreshTasks,
    clearError
  };
}

export function useTask(id: string) {
  const [task, setTask] = useState<BaseTaskDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTask = useCallback(async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          setTask(null);
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setTask(data.data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch task';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTask();
  }, [fetchTask]);

  return { task, loading, error, refresh: fetchTask };
}
