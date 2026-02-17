import { BaseValueObject } from './value-object.interface';
import { ValidationException } from '../exceptions/domain.exception';

/**
 * Task Status Value Object
 * Represents the status of a Task with business rules for transitions
 */
export class TaskStatus extends BaseValueObject<string> {
  private static readonly VALID_STATUSES = ['todo', 'in_progress', 'done', 'cancelled'] as const;
  private static readonly TRANSITIONS: Record<string, string[]> = {
    'todo': ['in_progress', 'cancelled'],
    'in_progress': ['done', 'cancelled'],
    'done': [], // Done is a final state
    'cancelled': ['todo'] // Can be reactivated from cancelled
  };

  constructor(value: string) {
    super(value);
  }

  protected validate(): void {
    if (!TaskStatus.VALID_STATUSES.includes(this.value as any)) {
      throw new ValidationException(`Invalid task status: ${this.value}. Valid statuses are: ${TaskStatus.VALID_STATUSES.join(', ')}`);
    }
  }

  /**
   * Factory methods for creating specific statuses
   */
  static Todo(): TaskStatus {
    return new TaskStatus('todo');
  }

  static InProgress(): TaskStatus {
    return new TaskStatus('in_progress');
  }

  static Done(): TaskStatus {
    return new TaskStatus('done');
  }

  static Cancelled(): TaskStatus {
    return new TaskStatus('cancelled');
  }

  static fromString(status: string): TaskStatus {
    return new TaskStatus(status);
  }

  /**
   * Status check methods
   */
  isTodo(): boolean {
    return this.value === 'todo';
  }

  isInProgress(): boolean {
    return this.value === 'in_progress';
  }

  isDone(): boolean {
    return this.value === 'done';
  }

  isCancelled(): boolean {
    return this.value === 'cancelled';
  }

  /**
   * Check if the task is in an active state
   */
  isActive(): boolean {
    return this.isTodo() || this.isInProgress();
  }

  /**
   * Check if the task is in a final state
   */
  isFinal(): boolean {
    return this.isDone() || this.isCancelled();
  }

  /**
   * Check if a transition to another status is allowed
   */
  canTransitionTo(newStatus: TaskStatus): boolean {
    return TaskStatus.TRANSITIONS[this.value]?.includes(newStatus.value) || false;
  }

  /**
   * Validate that a transition is allowed, throw exception if not
   */
  validateTransitionTo(newStatus: TaskStatus): void {
    if (!this.canTransitionTo(newStatus)) {
      throw new ValidationException(`Cannot transition from ${this.value} to ${newStatus.value}`);
    }
  }

  /**
   * Get all possible next statuses
   */
  getPossibleTransitions(): TaskStatus[] {
    const transitions = TaskStatus.TRANSITIONS[this.value] || [];
    return transitions.map(status => new TaskStatus(status));
  }

  /**
   * Get display-friendly label
   */
  getDisplayLabel(): string {
    const labels: Record<string, string> = {
      'todo': 'To Do',
      'in_progress': 'In Progress',
      'done': 'Done',
      'cancelled': 'Cancelled'
    };
    return labels[this.value] || this.value;
  }
}
