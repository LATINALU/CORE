/**
 * Base Value Object Interface
 * Core DDD pattern for immutable objects with validation
 */
import { DomainException } from '../exceptions/domain.exception';

export interface ValueObject<T> {
  getValue(): T;
  equals(other: ValueObject<T>): boolean;
}

/**
 * Abstract base class for Value Objects
 * Provides common implementation for equality checks
 */
export abstract class BaseValueObject<T> implements ValueObject<T> {
  protected readonly value: T;

  constructor(value: T) {
    this.value = value;
    this.validate();
  }

  getValue(): T {
    return this.value;
  }

  equals(other: ValueObject<T>): boolean {
    if (this.constructor !== other.constructor) return false;
    return this.value === other.getValue();
  }

  /**
   * Override this method in concrete Value Objects
   * to implement domain-specific validation rules
   */
  protected abstract validate(): void;

  /**
   * Helper method for string validation
   */
  protected validateStringNotEmpty(fieldName: string): void {
    if (typeof this.value !== 'string' || this.value.trim().length === 0) {
      throw new DomainException(`${fieldName} cannot be empty`);
    }
  }

  /**
   * Helper method for string length validation
   */
  protected validateStringLength(maxLength: number, fieldName: string): void {
    if (typeof this.value === 'string' && this.value.length > maxLength) {
      throw new DomainException(`${fieldName} cannot exceed ${maxLength} characters`);
    }
  }

  /**
   * Helper method for numeric range validation
   */
  protected validateRange(min: number, max: number, fieldName: string): void {
    if (typeof this.value === 'number' && (this.value < min || this.value > max)) {
      throw new DomainException(`${fieldName} must be between ${min} and ${max}`);
    }
  }
}
