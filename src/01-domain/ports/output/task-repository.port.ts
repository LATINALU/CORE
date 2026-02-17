import { Task } from '../../entities/task';
import { TaskId } from '../../value-objects/task-id';

/**
 * Task Repository Port (Output Port)
 * Defines the contract for task persistence operations
 * Following Hexagonal Architecture - this interface lives in the domain layer
 */
export interface TaskRepositoryPort {
  /**
   * Save a task (create or update)
   * @param task The task entity to save
   */
  save(task: Task): Promise<void>;

  /**
   * Find a task by its unique identifier
   * @param id The task ID to search for
   * @returns The task if found, null otherwise
   */
  findById(id: TaskId): Promise<Task | null>;

  /**
   * Find all tasks in the system
   * @returns Array of all tasks
   */
  findAll(): Promise<Task[]>;

  /**
   * Find all tasks with a specific status
   * @param status The status to filter by
   * @returns Array of tasks with the specified status
   */
  findByStatus(status: string): Promise<Task[]>;

  /**
   * Find all pending tasks (todo and in_progress)
   * @returns Array of active tasks
   */
  findPending(): Promise<Task[]>;

  /**
   * Find all completed tasks
   * @returns Array of completed tasks
   */
  findCompleted(): Promise<Task[]>;

  /**
   * Delete a task by its identifier
   * @param id The task ID to delete
   */
  deleteById(id: TaskId): Promise<void>;

  /**
   * Check if a task exists
   * @param id The task ID to check
   * @returns True if task exists, false otherwise
   */
  exists(id: TaskId): Promise<boolean>;

  /**
   * Count tasks by status
   * @param status The status to count
   * @returns Number of tasks with the specified status
   */
  countByStatus(status: string): Promise<number>;

  /**
   * Find tasks created within a date range
   * @param startDate Start date of the range
   * @param endDate End date of the range
   * @returns Array of tasks created in the date range
   */
  findByDateRange(startDate: Date, endDate: Date): Promise<Task[]>;

  /**
   * Search tasks by title
   * @param searchTerm The search term to look for in titles
   * @returns Array of tasks matching the search term
   */
  searchByTitle(searchTerm: string): Promise<Task[]>;
}
