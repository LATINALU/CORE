import { BaseDomainEvent } from './domain-event.interface';

/**
 * Task Created Event
 * Fired when a new task is created
 */
export class TaskCreatedEvent extends BaseDomainEvent {
  constructor(taskId: string, title: string) {
    super(taskId, { title });
  }
}

/**
 * Task Title Changed Event
 * Fired when a task's title is updated
 */
export class TaskTitleChangedEvent extends BaseDomainEvent {
  constructor(taskId: string, oldTitle: string, newTitle: string) {
    super(taskId, { oldTitle, newTitle });
  }
}

/**
 * Task Started Event
 * Fired when a task is moved from 'todo' to 'in_progress'
 */
export class TaskStartedEvent extends BaseDomainEvent {
  constructor(taskId: string) {
    super(taskId, {});
  }
}

/**
 * Task Completed Event
 * Fired when a task is marked as 'done'
 */
export class TaskCompletedEvent extends BaseDomainEvent {
  constructor(taskId: string, completedAt?: Date) {
    super(taskId, { completedAt: completedAt || new Date() });
  }
}

/**
 * Task Cancelled Event
 * Fired when a task is cancelled
 */
export class TaskCancelledEvent extends BaseDomainEvent {
  constructor(taskId: string) {
    super(taskId, {});
  }
}

/**
 * Task Reactivated Event
 * Fired when a cancelled task is reactivated to 'todo'
 */
export class TaskReactivatedEvent extends BaseDomainEvent {
  constructor(taskId: string) {
    super(taskId, {});
  }
}

/**
 * Task Deleted Event
 * Fired when a task is permanently deleted
 */
export class TaskDeletedEvent extends BaseDomainEvent {
  constructor(taskId: string) {
    super(taskId, {});
  }
}
