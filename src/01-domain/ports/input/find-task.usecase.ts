import { TaskOutputDTO } from './create-task.usecase';

/**
 * Find Task Use Case Port (Input Port)
 * Defines the contract for finding/retrieving tasks
 */

// Input DTO for finding a task by ID
export interface FindTaskInputDTO {
  id: string;
}

// Input DTO for listing tasks with filters
export interface ListTasksInputDTO {
  status?: string;
  limit?: number;
  offset?: number;
  searchTerm?: string;
}

// Output DTO for task listing
export interface TaskListOutputDTO {
  tasks: TaskOutputDTO[];
  total: number;
  hasMore: boolean;
}

/**
 * Use Case Interface for finding tasks
 */
export interface FindTaskUseCasePort {
  /**
   * Find a task by its ID
   * @param input The task ID to search for
   * @returns Promise resolving to the task data or null if not found
   */
  execute(input: FindTaskInputDTO): Promise<TaskOutputDTO | null>;
}

/**
 * Use Case Interface for listing tasks
 */
export interface ListTasksUseCasePort {
  /**
   * List tasks with optional filters
   * @param input The filtering and pagination options
   * @returns Promise resolving to paginated task list
   */
  execute(input: ListTasksInputDTO): Promise<TaskListOutputDTO>;
}
