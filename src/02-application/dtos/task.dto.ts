/**
 * Task Data Transfer Objects
 * Used for data transfer between application layer and external interfaces
 */

// Base Task DTO with common properties
export interface BaseTaskDTO {
  id: string;
  title: string;
  status: 'todo' | 'in_progress' | 'done' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

// Extended Task DTO with additional properties
export interface ExtendedTaskDTO extends BaseTaskDTO {
  description?: string;
  dueDate?: string;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  estimatedDuration?: number; // in minutes
  actualDuration?: number; // in minutes
}

// Task Creation Request DTO
export interface CreateTaskRequestDTO {
  title: string;
  description?: string;
  dueDate?: string;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  estimatedDuration?: number;
}

// Task Update Request DTO
export interface UpdateTaskRequestDTO {
  title?: string;
  description?: string;
  dueDate?: string;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  estimatedDuration?: number;
}

// Task Status Update Request DTO
export interface UpdateTaskStatusRequestDTO {
  status: 'todo' | 'in_progress' | 'done' | 'cancelled';
}

// Task List Query Parameters DTO
export interface TaskListQueryDTO {
  status?: string;
  priority?: string;
  tags?: string[];
  dueDateFrom?: string;
  dueDateTo?: string;
  createdFrom?: string;
  createdTo?: string;
  search?: string;
  sortBy?: 'title' | 'createdAt' | 'updatedAt' | 'dueDate' | 'priority';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// Task List Response DTO
export interface TaskListResponseDTO {
  tasks: BaseTaskDTO[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  filters: {
    status?: string;
    priority?: string;
    tags?: string[];
    search?: string;
  };
}

// Task Statistics DTO
export interface TaskStatsDTO {
  total: number;
  byStatus: {
    todo: number;
    inProgress: number;
    done: number;
    cancelled: number;
  };
  byPriority: {
    low: number;
    medium: number;
    high: number;
  };
  overdue: number;
  dueToday: number;
  completedThisWeek: number;
  averageCompletionTime?: number; // in minutes
}

// Task Validation Error DTO
export interface TaskValidationErrorDTO {
  field: string;
  message: string;
  value?: any;
}

// Task Bulk Operation DTO
export interface BulkTaskOperationDTO {
  taskIds: string[];
  operation: 'complete' | 'cancel' | 'delete' | 'reactivate';
}

// Task Bulk Operation Result DTO
export interface BulkTaskOperationResultDTO {
  successful: string[];
  failed: {
    taskId: string;
    error: string;
  }[];
  totalProcessed: number;
  successCount: number;
  failureCount: number;
}
