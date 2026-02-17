/**
 * Create Task Use Case Port (Input Port)
 * Defines the contract for creating a new task
 * Following Hexagonal Architecture - this interface lives in the domain layer
 */

// Input DTO - represents the data needed to create a task
export interface CreateTaskInputDTO {
  title: string;
  description?: string; // Optional for future implementation
  dueDate?: Date; // Optional for future implementation
  priority?: 'low' | 'medium' | 'high'; // Optional for future implementation
}

// Output DTO - represents the data returned after task creation
export interface TaskOutputDTO {
  id: string;
  title: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

/**
 * Use Case Interface for creating tasks
 * This is the contract that the application layer will implement
 */
export interface CreateTaskUseCasePort {
  /**
   * Execute the create task use case
   * @param input The input data for creating a task
   * @returns Promise resolving to the created task data
   */
  execute(input: CreateTaskInputDTO): Promise<TaskOutputDTO>;
}
