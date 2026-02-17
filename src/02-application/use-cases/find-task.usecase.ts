import { 
  FindTaskUseCasePort,
  FindTaskInputDTO,
  ListTasksUseCasePort,
  ListTasksInputDTO,
  TaskListOutputDTO,
  TaskOutputDTO,
  TaskRepositoryPort
} from '../../01-domain';
import { NotFoundException } from '../../01-domain/exceptions/domain.exception';

/**
 * Find Task Use Case Implementation
 * Handles retrieving individual tasks by ID
 */
export class FindTaskUseCase implements FindTaskUseCasePort {
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  async execute(input: FindTaskInputDTO): Promise<TaskOutputDTO | null> {
    // Validate input
    if (!input.id || input.id.trim().length === 0) {
      throw new NotFoundException('Task', input.id);
    }

    // Find the task using the repository port
    const task = await this.taskRepository.findById(
      // Convert string ID to TaskId value object
      { getValue: () => input.id } as any
    );

    // Return null if not found (or throw exception based on requirements)
    if (!task) {
      return null;
    }

    // Map domain entity to output DTO
    return this.mapToOutputDTO(task);
  }

  private mapToOutputDTO(task: any): TaskOutputDTO {
    return {
      id: task.id.getValue(),
      title: task.title.getValue(),
      status: task.status.getValue(),
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
      completedAt: task.completedAt?.toISOString()
    };
  }
}

/**
 * List Tasks Use Case Implementation
 * Handles listing tasks with filtering and pagination
 */
export class ListTasksUseCase implements ListTasksUseCasePort {
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  async execute(input: ListTasksInputDTO): Promise<TaskListOutputDTO> {
    // Set default values for pagination
    const limit = input.limit || 20;
    const offset = input.offset || 0;

    // Validate pagination parameters
    if (limit < 1 || limit > 100) {
      throw new Error('Limit must be between 1 and 100');
    }

    if (offset < 0) {
      throw new Error('Offset must be non-negative');
    }

    // Get tasks based on filters
    let tasks: any[];
    
    if (input.searchTerm && input.searchTerm.trim().length > 0) {
      tasks = await this.taskRepository.searchByTitle(input.searchTerm);
    } else if (input.status) {
      tasks = await this.taskRepository.findByStatus(input.status);
    } else {
      tasks = await this.taskRepository.findAll();
    }

    // Apply pagination
    const total = tasks.length;
    const paginatedTasks = tasks.slice(offset, offset + limit);
    const hasMore = offset + limit < total;

    // Map to output DTOs
    const taskDTOs = paginatedTasks.map(task => this.mapToOutputDTO(task));

    return {
      tasks: taskDTOs,
      total,
      hasMore
    };
  }

  private mapToOutputDTO(task: any): TaskOutputDTO {
    return {
      id: task.id.getValue(),
      title: task.title.getValue(),
      status: task.status.getValue(),
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
      completedAt: task.completedAt?.toISOString()
    };
  }
}
