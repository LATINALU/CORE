import { TaskOutputDTO } from './create-task.usecase';

/**
 * Update Task Status Use Case Port (Input Port)
 * Defines the contract for updating task status
 */

// Input DTO for updating task status
export interface UpdateTaskStatusInputDTO {
  id: string;
  status: 'todo' | 'in_progress' | 'done' | 'cancelled';
}

/**
 * Use Case Interface for updating task status
 */
export interface UpdateTaskStatusUseCasePort {
  /**
   * Update the status of a task
   * @param input The task ID and new status
   * @returns Promise resolving to the updated task data
   */
  execute(input: UpdateTaskStatusInputDTO): Promise<TaskOutputDTO>;
}

/**
 * Use Case Interface for completing a task (shortcut)
 */
export interface CompleteTaskUseCasePort {
  /**
   * Mark a task as completed
   * @param input The task ID to complete
   * @returns Promise resolving to the updated task data
   */
  execute(input: { id: string }): Promise<TaskOutputDTO>;
}

/**
 * Use Case Interface for cancelling a task
 */
export interface CancelTaskUseCasePort {
  /**
   * Cancel a task
   * @param input The task ID to cancel
   * @returns Promise resolving to the updated task data
   */
  execute(input: { id: string }): Promise<TaskOutputDTO>;
}

/**
 * Use Case Interface for reactivating a task
 */
export interface ReactivateTaskUseCasePort {
  /**
   * Reactivate a cancelled task
   * @param input The task ID to reactivate
   * @returns Promise resolving to the updated task data
   */
  execute(input: { id: string }): Promise<TaskOutputDTO>;
}
