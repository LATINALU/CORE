import { BaseValueObject } from './value-object.interface';
import { ValidationException } from '../exceptions/domain.exception';

/**
 * Task ID Value Object
 * Represents the unique identifier of a Task entity
 */
export class TaskId extends BaseValueObject<string> {
  private static readonly UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  constructor(value: string) {
    super(value);
  }

  protected validate(): void {
    if (!TaskId.isValidUUID(this.value)) {
      throw new ValidationException(`Invalid Task ID format: ${this.value}`);
    }
  }

  private static isValidUUID(uuid: string): boolean {
    return TaskId.UUID_REGEX.test(uuid);
  }

  /**
   * Factory method to create a new unique Task ID
   */
  static createUnique(): TaskId {
    const uuid = TaskId.generateUUID();
    return new TaskId(uuid);
  }

  /**
   * Generate a UUID v4
   */
  private static generateUUID(): string {
    // Simple UUID v4 generator
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  /**
   * Factory method to create TaskId from existing string
   */
  static fromString(id: string): TaskId {
    return new TaskId(id);
  }

  /**
   * Check if this is a new (unsaved) Task ID
   */
  isNew(): boolean {
    // For simplicity, we'll consider IDs starting with 'temp-' as new
    return this.value.startsWith('temp-');
  }

  /**
   * Create a temporary Task ID for new entities
   */
  static createTemp(): TaskId {
    return new TaskId(`temp-${TaskId.generateUUID()}`);
  }
}
