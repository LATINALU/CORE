/**
 * Validation Utility Functions
 * Common validation patterns used across the application
 */

/**
 * Result type for validation operations
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Validator function type
 */
export type Validator<T> = (value: T) => ValidationResult;

/**
 * Create a validation result
 */
export function createValidationResult(isValid: boolean, errors: string[] = []): ValidationResult {
  return { isValid, errors };
}

/**
 * Check if value is defined (not null or undefined)
 */
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/**
 * Check if value is a string
 */
export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

/**
 * Check if value is a number
 */
export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value);
}

/**
 * Check if value is an integer
 */
export function isInteger(value: unknown): value is number {
  return isNumber(value) && Number.isInteger(value);
}

/**
 * Check if value is a positive number
 */
export function isPositiveNumber(value: unknown): boolean {
  return isNumber(value) && value > 0;
}

/**
 * Check if value is within a range
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

/**
 * Check if string length is within range
 */
export function isStringLengthInRange(value: string, min: number, max: number): boolean {
  const length = value.length;
  return length >= min && length <= max;
}

/**
 * Check if string matches a regex pattern
 */
export function matchesPattern(value: string, pattern: RegExp): boolean {
  return pattern.test(value);
}

/**
 * Check if array contains duplicates
 */
export function hasDuplicates<T>(array: T[]): boolean {
  return new Set(array).size !== array.length;
}

/**
 * Check if array contains a value
 */
export function contains<T>(array: T[], value: T): boolean {
  return array.some(item => item === value);
}

/**
 * Validate required fields in an object
 */
export function validateRequiredFields(obj: Record<string, any>, requiredFields: string[]): ValidationResult {
  const errors: string[] = [];
  
  for (const field of requiredFields) {
    if (!isDefined(obj[field])) {
      errors.push(`Field '${field}' is required`);
    }
  }
  
  return createValidationResult(errors.length === 0, errors);
}

/**
 * Validate email format
 */
export function validateEmail(email: string): ValidationResult {
  const errors: string[] = [];
  
  if (!isString(email)) {
    errors.push('Email must be a string');
  } else if (!isStringLengthInRange(email, 1, 254)) {
    errors.push('Email must be between 1 and 254 characters');
  } else if (!matchesPattern(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    errors.push('Email format is invalid');
  }
  
  return createValidationResult(errors.length === 0, errors);
}

/**
 * Validate password strength
 */
export function validatePassword(password: string, minLength: number = 8): ValidationResult {
  const errors: string[] = [];
  
  if (!isString(password)) {
    errors.push('Password must be a string');
  } else if (password.length < minLength) {
    errors.push(`Password must be at least ${minLength} characters`);
  } else {
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }
  }
  
  return createValidationResult(errors.length === 0, errors);
}

/**
 * Validate URL format
 */
export function validateUrl(url: string): ValidationResult {
  const errors: string[] = [];
  
  if (!isString(url)) {
    errors.push('URL must be a string');
  } else {
    try {
      new URL(url);
    } catch {
      errors.push('URL format is invalid');
    }
  }
  
  return createValidationResult(errors.length === 0, errors);
}

/**
 * Validate UUID format
 */
export function validateUuid(uuid: string): ValidationResult {
  const errors: string[] = [];
  
  if (!isString(uuid)) {
    errors.push('UUID must be a string');
  } else if (!matchesPattern(uuid, /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)) {
    errors.push('UUID format is invalid');
  }
  
  return createValidationResult(errors.length === 0, errors);
}

/**
 * Validate array has items
 */
export function validateArrayNotEmpty(array: unknown[]): ValidationResult {
  const errors: string[] = [];
  
  if (!Array.isArray(array)) {
    errors.push('Value must be an array');
  } else if (array.length === 0) {
    errors.push('Array must contain at least one item');
  }
  
  return createValidationResult(errors.length === 0, errors);
}

/**
 * Validate array items match a type
 */
export function validateArrayItems<T>(array: unknown[], itemValidator: (item: unknown) => ValidationResult): ValidationResult {
  const errors: string[] = [];
  
  if (!Array.isArray(array)) {
    return createValidationResult(false, ['Value must be an array']);
  }
  
  for (let i = 0; i < array.length; i++) {
    const result = itemValidator(array[i]);
    if (!result.isValid) {
      errors.push(...result.errors.map(e => `Item at index ${i}: ${e}`));
    }
  }
  
  return createValidationResult(errors.length === 0, errors);
}

/**
 * Combine multiple validation results
 */
export function combineValidations(...results: ValidationResult[]): ValidationResult {
  const allErrors = results.flatMap(r => r.errors);
  return createValidationResult(results.every(r => r.isValid), allErrors);
}

/**
 * Pipe validation through multiple validators
 */
export function pipeValidation<T>(value: T, ...validators: Validator<T>[]): ValidationResult {
  return validators.reduce((acc, validator) => {
    if (!acc.isValid) return acc;
    return validator(value);
  }, createValidationResult(true));
}
