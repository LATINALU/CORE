import { 
  UpdateTaskStatusUseCasePort,
  UpdateTaskStatusInputDTO,
  CompleteTaskUseCasePort,
  CancelTaskUseCasePort,
  ReactivateTaskUseCasePort,
  TaskOutputDTO,
  TaskRepositoryPort,
  TaskId
} from '../../01-domain';
import { NotFoundException, ValidationException } from '../../01-domain/exceptions/domain.exception';

/**
 * Update Task Status Use Case Implementation
 * Handles updating task status with business rule validation
 */
export class UpdateTaskStatusUseCase implements UpdateTaskStatusUseCasePort {
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  async execute(input: UpdateTaskStatusInputDTO): Promise<TaskOutputDTO> {
    // Validate input
    this.validateInput(input);

    // Find the task
    const taskId = TaskId.fromString(input.id);
    const task = await this.taskRepository.findById(taskId);
    
    if (!task) {
      throw new NotFoundException('Task', input.id);
    }

    // Apply the status change based on the requested status
    this.applyStatusChange(task, input.status);

    // Save the updated task
    await this.taskRepository.save(task);

    // Map to output DTO
    return this.mapToOutputDTO(task);
  }

  private validateInput(input: UpdateTaskStatusInputDTO): void {
    if (!input.id || input.id.trim().length === 0) {
      throw new ValidationException('Task ID is required');
    }

    const validStatuses = ['todo', 'in_progress', 'done', 'cancelled'];
    if (!validStatuses.includes(input.status)) {
      throw new ValidationException(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
    }
  }

  private applyStatusChange(task: any, newStatus: string): void {
    switch (newStatus) {
      case 'in_progress':
        task.start();
        break;
      case 'done':
        task.complete();
        break;
      case 'cancelled':
        task.cancel();
        break;
      case 'todo':
        // Only allow transition to todo from cancelled status
        task.reactivate();
        break;
    }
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
 * Complete Task Use Case Implementation
 * Shortcut use case for completing tasks
 */
export class CompleteTaskUseCase implements CompleteTaskUseCasePort {
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  async execute(input: { id: string }): Promise<TaskOutputDTO> {
    const updateUseCase = new UpdateTaskStatusUseCase(this.taskRepository);
    return updateUseCase.execute({
      id: input.id,
      status: 'done'
    });
  }
}

/**
 * Cancel Task Use Case Implementation
 * Shortcut use case for cancelling tasks
 */
export class CancelTaskUseCase implements CancelTaskUseCasePort {
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  async execute(input: { id: string }): Promise<TaskOutputDTO> {
    const updateUseCase = new UpdateTaskStatusUseCase(this.taskRepository);
    return updateUseCase.execute({
      id: input.id,
      status: 'cancelled'
    });
  }
}

/**
 * Reactivate Task Use Case Implementation
 * Shortcut use case for reactivating cancelled tasks
 */
export class ReactivateTaskUseCase implements ReactivateTaskUseCasePort {
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  async execute(input: { id: string }): Promise<TaskOutputDTO> {
    const updateUseCase = new UpdateTaskStatusUseCase(this.taskRepository);
    return updateUseCase.execute({
      id: input.id,
      status: 'todo'
    });
  }
}
