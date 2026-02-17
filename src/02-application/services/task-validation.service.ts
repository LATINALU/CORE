import { ValidationException } from '../../01-domain/exceptions/domain.exception';
import { CreateTaskRequestDTO, UpdateTaskRequestDTO, TaskValidationErrorDTO } from '../dtos/task.dto';

/**
 * Task Validation Service
 * Application service for validating task-related data
 * Contains validation rules that don't belong in the domain layer
 */
export class TaskValidationService {
  /**
   * Validate task creation request
   */
  static validateCreateTaskRequest(request: CreateTaskRequestDTO): TaskValidationErrorDTO[] {
    const errors: TaskValidationErrorDTO[] = [];

    // Title validation
    if (!request.title || request.title.trim().length === 0) {
      errors.push({
        field: 'title',
        message: 'Title is required'
      });
    } else if (request.title.trim().length > 100) {
      errors.push({
        field: 'title',
        message: 'Title cannot exceed 100 characters',
        value: request.title
      });
    }

    // Description validation
    if (request.description && request.description.length > 500) {
      errors.push({
        field: 'description',
        message: 'Description cannot exceed 500 characters',
        value: request.description
      });
    }

    // Due date validation
    if (request.dueDate) {
      const dueDate = new Date(request.dueDate);
      if (isNaN(dueDate.getTime())) {
        errors.push({
          field: 'dueDate',
          message: 'Invalid due date format',
          value: request.dueDate
        });
      } else if (dueDate <= new Date()) {
        errors.push({
          field: 'dueDate',
          message: 'Due date must be in the future',
          value: request.dueDate
        });
      }
    }

    // Priority validation
    if (request.priority && !['low', 'medium', 'high'].includes(request.priority)) {
      errors.push({
        field: 'priority',
        message: 'Priority must be low, medium, or high',
        value: request.priority
      });
    }

    // Tags validation
    if (request.tags) {
      if (request.tags.length > 10) {
        errors.push({
          field: 'tags',
          message: 'Cannot have more than 10 tags',
          value: request.tags
        });
      }

      for (const tag of request.tags) {
        if (tag.length > 20) {
          errors.push({
            field: 'tags',
            message: 'Tag cannot exceed 20 characters',
            value: tag
          });
        }
      }
    }

    // Estimated duration validation
    if (request.estimatedDuration !== undefined) {
      if (typeof request.estimatedDuration !== 'number' || request.estimatedDuration <= 0) {
        errors.push({
          field: 'estimatedDuration',
          message: 'Estimated duration must be a positive number',
          value: request.estimatedDuration
        });
      } else if (request.estimatedDuration > 480) { // 8 hours max
        errors.push({
          field: 'estimatedDuration',
          message: 'Estimated duration cannot exceed 480 minutes (8 hours)',
          value: request.estimatedDuration
        });
      }
    }

    return errors;
  }

  /**
   * Validate task update request
   */
  static validateUpdateTaskRequest(request: UpdateTaskRequestDTO): TaskValidationErrorDTO[] {
    const errors: TaskValidationErrorDTO[] = [];

    // Title validation (if provided)
    if (request.title !== undefined) {
      if (!request.title || request.title.trim().length === 0) {
        errors.push({
          field: 'title',
          message: 'Title cannot be empty'
        });
      } else if (request.title.trim().length > 100) {
        errors.push({
          field: 'title',
          message: 'Title cannot exceed 100 characters',
          value: request.title
        });
      }
    }

    // Description validation (if provided)
    if (request.description !== undefined && request.description && request.description.length > 500) {
      errors.push({
        field: 'description',
        message: 'Description cannot exceed 500 characters',
        value: request.description
      });
    }

    // Due date validation (if provided)
    if (request.dueDate !== undefined && request.dueDate) {
      const dueDate = new Date(request.dueDate);
      if (isNaN(dueDate.getTime())) {
        errors.push({
          field: 'dueDate',
          message: 'Invalid due date format',
          value: request.dueDate
        });
      } else if (dueDate <= new Date()) {
        errors.push({
          field: 'dueDate',
          message: 'Due date must be in the future',
          value: request.dueDate
        });
      }
    }

    // Priority validation (if provided)
    if (request.priority !== undefined && !['low', 'medium', 'high'].includes(request.priority)) {
      errors.push({
        field: 'priority',
        message: 'Priority must be low, medium, or high',
        value: request.priority
      });
    }

    // Tags validation (if provided)
    if (request.tags !== undefined) {
      if (request.tags.length > 10) {
        errors.push({
          field: 'tags',
          message: 'Cannot have more than 10 tags',
          value: request.tags
        });
      }

      for (const tag of request.tags) {
        if (tag.length > 20) {
          errors.push({
            field: 'tags',
            message: 'Tag cannot exceed 20 characters',
            value: tag
          });
        }
      }
    }

    // Estimated duration validation (if provided)
    if (request.estimatedDuration !== undefined) {
      if (typeof request.estimatedDuration !== 'number' || request.estimatedDuration <= 0) {
        errors.push({
          field: 'estimatedDuration',
          message: 'Estimated duration must be a positive number',
          value: request.estimatedDuration
        });
      } else if (request.estimatedDuration > 480) {
        errors.push({
          field: 'estimatedDuration',
          message: 'Estimated duration cannot exceed 480 minutes (8 hours)',
          value: request.estimatedDuration
        });
      }
    }

    return errors;
  }

  /**
   * Throw validation exception if errors exist
   */
  static throwIfHasErrors(errors: TaskValidationErrorDTO[]): void {
    if (errors.length > 0) {
      const errorMessage = errors.map(e => `${e.field}: ${e.message}`).join('; ');
      throw new ValidationException(`Validation failed: ${errorMessage}`);
    }
  }

  /**
   * Validate pagination parameters
   */
  static validatePaginationParams(page: number, limit: number): TaskValidationErrorDTO[] {
    const errors: TaskValidationErrorDTO[] = [];

    if (page !== undefined && (page < 1 || page > 1000)) {
      errors.push({
        field: 'page',
        message: 'Page must be between 1 and 1000',
        value: page
      });
    }

    if (limit !== undefined && (limit < 1 || limit > 100)) {
      errors.push({
        field: 'limit',
        message: 'Limit must be between 1 and 100',
        value: limit
      });
    }

    return errors;
  }
}
