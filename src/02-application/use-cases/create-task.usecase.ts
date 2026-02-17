import { 
  CreateTaskUseCasePort, 
  CreateTaskInputDTO, 
  TaskOutputDTO,
  TaskRepositoryPort 
} from '../../01-domain';
import { Task } from '../../01-domain';
import { ValidationException, NotFoundException } from '../../01-domain/exceptions/domain.exception';

/**
 * Create Task Use Case Implementation
 * Orchestrates the creation of a new task following Clean Architecture principles
 */
export class CreateTaskUseCase implements CreateTaskUseCasePort {
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  async execute(input: CreateTaskInputDTO): Promise<TaskOutputDTO> {
    // Validate input
    this.validateInput(input);

    // Check for duplicate tasks (business rule: titles should be unique for active tasks)
    await this.validateUniqueTitle(input.title);

    // Create the domain entity
    const newTask = Task.create(input.title);

    // Persist the entity using the repository port
    await this.taskRepository.save(newTask);

    // Map domain entity to output DTO
    return this.mapToOutputDTO(newTask);
  }

  private validateInput(input: CreateTaskInputDTO): void {
    if (!input.title || input.title.trim().length === 0) {
      throw new ValidationException('Task title is required');
    }

    if (input.title.length > 100) {
      throw new ValidationException('Task title cannot exceed 100 characters');
    }

    // Additional validations for optional fields
    if (input.dueDate && input.dueDate <= new Date()) {
      throw new ValidationException('Due date must be in the future');
    }

    if (input.priority && !['low', 'medium', 'high'].includes(input.priority)) {
      throw new ValidationException('Priority must be low, medium, or high');
    }
  }

  private async validateUniqueTitle(title: string): Promise<void> {
    // In a real implementation, you might check for duplicate titles
    // This is a business rule example
    const existingTasks = await this.taskRepository.searchByTitle(title);
    const activeDuplicates = existingTasks.filter(task => task.isActive());
    
    if (activeDuplicates.length > 0) {
      throw new ValidationException(`A task with title "${title}" already exists and is active`);
    }
  }

  private mapToOutputDTO(task: Task): TaskOutputDTO {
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
