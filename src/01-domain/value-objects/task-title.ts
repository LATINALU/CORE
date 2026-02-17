import { BaseValueObject } from './value-object.interface';
import { ValidationException } from '../exceptions/domain.exception';

/**
 * Task Title Value Object
 * Represents the title of a Task with business validation rules
 */
export class TaskTitle extends BaseValueObject<string> {
  private static readonly MIN_LENGTH = 1;
  private static readonly MAX_LENGTH = 100;

  constructor(value: string) {
    super(value);
  }

  protected validate(): void {
    this.validateStringNotEmpty('Task title');
    this.validateStringLength(TaskTitle.MAX_LENGTH, 'Task title');
    
    if (this.value.trim().length < TaskTitle.MIN_LENGTH) {
      throw new ValidationException(`Task title must have at least ${TaskTitle.MIN_LENGTH} character`);
    }
  }

  /**
   * Factory method to create a valid Task Title
   */
  static create(title: string): TaskTitle {
    return new TaskTitle(title.trim());
  }

  /**
   * Check if title contains only whitespace
   */
  isEmpty(): boolean {
    return this.value.trim().length === 0;
  }

  /**
   * Get the length of the title
   */
  getLength(): number {
    return this.value.length;
  }

  /**
   * Check if title exceeds maximum length
   */
  exceedsMaxLength(): boolean {
    return this.value.length > TaskTitle.MAX_LENGTH;
  }

  /**
   * Get a truncated version for preview purposes
   */
  getPreview(maxLength: number = 50): string {
    if (this.value.length <= maxLength) {
      return this.value;
    }
    return this.value.substring(0, maxLength - 3) + '...';
  }

  /**
   * Check if title contains specific keywords
   */
  containsKeywords(keywords: string[]): boolean {
    const lowerTitle = this.value.toLowerCase();
    return keywords.some(keyword => lowerTitle.includes(keyword.toLowerCase()));
  }
}
