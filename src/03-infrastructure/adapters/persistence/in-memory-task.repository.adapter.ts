import { 
  TaskRepositoryPort, 
  Task, 
  TaskId 
} from '../../../01-domain';
import { NotFoundException } from '../../../01-domain/exceptions/domain.exception';

/**
 * In-Memory Task Repository Adapter
 * Implementation of TaskRepositoryPort for testing and development
 * This adapter knows about persistence details but not about business logic
 */
export class InMemoryTaskRepositoryAdapter implements TaskRepositoryPort {
  private tasks: Map<string, any> = new Map();

  async save(task: Task): Promise<void> {
    const taskData = {
      id: task.id.getValue(),
      title: task.title.getValue(),
      status: task.status.getValue(),
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      completedAt: task.completedAt
    };
    
    this.tasks.set(task.id.getValue(), taskData);
  }

  async findById(id: TaskId): Promise<Task | null> {
    const taskData = this.tasks.get(id.getValue());
    
    if (!taskData) {
      return null;
    }

    // Reconstitute the domain entity from data
    return Task.restore(
      taskData.id,
      taskData.title,
      taskData.status,
      taskData.createdAt,
      taskData.updatedAt,
      taskData.completedAt
    );
  }

  async findAll(): Promise<Task[]> {
    const allTasks = Array.from(this.tasks.values());
    
    return allTasks.map(taskData => 
      Task.restore(
        taskData.id,
        taskData.title,
        taskData.status,
        taskData.createdAt,
        taskData.updatedAt,
        taskData.completedAt
      )
    );
  }

  async findByStatus(status: string): Promise<Task[]> {
    const allTasks = await this.findAll();
    return allTasks.filter(task => task.status.getValue() === status);
  }

  async findPending(): Promise<Task[]> {
    const allTasks = await this.findAll();
    return allTasks.filter(task => task.isActive());
  }

  async findCompleted(): Promise<Task[]> {
    const allTasks = await this.findAll();
    return allTasks.filter(task => task.isCompleted());
  }

  async deleteById(id: TaskId): Promise<void> {
    const exists = this.tasks.has(id.getValue());
    if (!exists) {
      throw new NotFoundException('Task', id.getValue());
    }
    
    this.tasks.delete(id.getValue());
  }

  async exists(id: TaskId): Promise<boolean> {
    return this.tasks.has(id.getValue());
  }

  async countByStatus(status: string): Promise<number> {
    const tasks = await this.findByStatus(status);
    return tasks.length;
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Task[]> {
    const allTasks = await this.findAll();
    return allTasks.filter(task => {
      const createdAt = task.createdAt;
      return createdAt >= startDate && createdAt <= endDate;
    });
  }

  async searchByTitle(searchTerm: string): Promise<Task[]> {
    const allTasks = await this.findAll();
    const lowerSearchTerm = searchTerm.toLowerCase();
    
    return allTasks.filter(task => 
      task.title.getValue().toLowerCase().includes(lowerSearchTerm)
    );
  }

  /**
   * Clear all tasks (useful for testing)
   */
  clear(): void {
    this.tasks.clear();
  }

  /**
   * Get the total number of tasks (useful for testing)
   */
  count(): number {
    return this.tasks.size;
  }

  /**
   * Seed with sample data (useful for development)
   */
  async seedWithSampleData(): Promise<void> {
    const sampleTasks = [
      Task.create('Complete project documentation'),
      Task.create('Review pull requests'),
      Task.create('Update dependencies'),
      Task.create('Fix critical bug in production'),
      Task.create('Implement new feature')
    ];

    // Set some tasks to different statuses
    sampleTasks[1].start(); // In progress
    sampleTasks[2].complete(); // Done
    sampleTasks[3].cancel(); // Cancelled

    for (const task of sampleTasks) {
      await this.save(task);
    }
  }
}
