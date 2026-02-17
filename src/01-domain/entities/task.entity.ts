import { TaskId } from '../value-objects/task-id';
import { TaskTitle } from '../value-objects/task-title';
import { TaskStatus } from '../value-objects/task-status';
import { BusinessRuleException, ValidationException } from '../exceptions/domain.exception';

/**
 * Task Entity
 * Core domain entity representing a task in the system
 * Contains business logic and enforces invariants
 */
export class Task {
  private readonly _id: TaskId;
  private _title: TaskTitle;
  private _status: TaskStatus;
  private readonly _createdAt: Date;
  private _updatedAt: Date;
  private _completedAt?: Date;

  // Private constructor to enforce factory methods
  private constructor(
    id: TaskId,
    title: TaskTitle,
    status: TaskStatus,
    createdAt: Date,
    updatedAt: Date,
    completedAt?: Date
  ) {
    this._id = id;
    this._title = title;
    this._status = status;
    this._createdAt = createdAt;
    this._updatedAt = updatedAt;
    this._completedAt = completedAt;
  }

  /**
   * Factory method to create a new Task
   * Business rule: New tasks always start with 'todo' status
   */
  static create(title: string): Task {
    const id = TaskId.createUnique();
    const taskTitle = TaskTitle.create(title);
    const status = TaskStatus.Todo();
    const now = new Date();

    const task = new Task(id, taskTitle, status, now, now);
    
    // Domain event would be published here in a real implementation
    // DomainEventPublisher.publish(new TaskCreatedEvent(id, title));
    
    return task;
  }

  /**
   * Factory method to restore a Task from persistence
   * Used when reconstructing entities from database
   */
  static restore(
    id: string,
    title: string,
    status: string,
    createdAt: Date,
    updatedAt: Date,
    completedAt?: Date
  ): Task {
    const taskId = TaskId.fromString(id);
    const taskTitle = TaskTitle.create(title);
    const taskStatus = TaskStatus.fromString(status);

    return new Task(taskId, taskTitle, taskStatus, createdAt, updatedAt, completedAt);
  }

  // Business behavior methods

  /**
   * Change the task title
   * Business rule: Title can be changed at any time except when task is done
   */
  changeTitle(newTitle: string): void {
    if (this._status.isDone()) {
      throw new BusinessRuleException('Cannot change title of a completed task');
    }

    const oldTitle = this._title.getValue();
    this._title = TaskTitle.create(newTitle);
    this._updatedAt = new Date();

    // Domain event would be published here
    // DomainEventPublisher.publish(new TaskTitleChangedEvent(this._id, oldTitle, newTitle));
  }

  /**
   * Start working on the task
   * Business rule: Can only start if status is 'todo'
   */
  start(): void {
    this._status.validateTransitionTo(TaskStatus.InProgress());
    
    this._status = TaskStatus.InProgress();
    this._updatedAt = new Date();

    // Domain event would be published here
    // DomainEventPublisher.publish(new TaskStartedEvent(this._id));
  }

  /**
   * Complete the task
   * Business rule: Can only complete if status is 'in_progress'
   */
  complete(): void {
    this._status.validateTransitionTo(TaskStatus.Done());
    
    this._status = TaskStatus.Done();
    this._updatedAt = new Date();
    this._completedAt = new Date();

    // Domain event would be published here
    // DomainEventPublisher.publish(new TaskCompletedEvent(this._id));
  }

  /**
   * Cancel the task
   * Business rule: Can cancel from 'todo' or 'in_progress' states
   */
  cancel(): void {
    this._status.validateTransitionTo(TaskStatus.Cancelled());
    
    this._status = TaskStatus.Cancelled();
    this._updatedAt = new Date();

    // Domain event would be published here
    // DomainEventPublisher.publish(new TaskCancelledEvent(this._id));
  }

  /**
   * Reactivate a cancelled task
   * Business rule: Can only reactivate from 'cancelled' to 'todo'
   */
  reactivate(): void {
    this._status.validateTransitionTo(TaskStatus.Todo());
    
    this._status = TaskStatus.Todo();
    this._updatedAt = new Date();

    // Domain event would be published here
    // DomainEventPublisher.publish(new TaskReactivatedEvent(this._id));
  }

  // Query methods (getters)

  get id(): TaskId {
    return this._id;
  }

  get title(): TaskTitle {
    return this._title;
  }

  get status(): TaskStatus {
    return this._status;
  }

  get createdAt(): Date {
    return new Date(this._createdAt);
  }

  get updatedAt(): Date {
    return new Date(this._updatedAt);
  }

  get completedAt(): Date | undefined {
    return this._completedAt ? new Date(this._completedAt) : undefined;
  }

  // Additional query methods

  /**
   * Check if task is completed
   */
  isCompleted(): boolean {
    return this._status.isDone();
  }

  /**
   * Check if task is active (not done or cancelled)
   */
  isActive(): boolean {
    return this._status.isActive();
  }

  /**
   * Get the duration the task took to complete (if completed)
   */
  getCompletionDuration(): number | null {
    if (!this._completedAt) {
      return null;
    }
    return this._completedAt.getTime() - this._createdAt.getTime();
  }

  /**
   * Check if task is overdue (would require due date in real implementation)
   */
  isOverdue(): boolean {
    // Placeholder for future implementation with due dates
    return false;
  }

  /**
   * Get a summary of the task for display purposes
   */
  getSummary(): string {
    return `[${this._status.getDisplayLabel()}] ${this._title.getValue()}`;
  }
}
