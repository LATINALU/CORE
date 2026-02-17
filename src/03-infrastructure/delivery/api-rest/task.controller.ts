import { Request, Response } from 'express';
import { 
  CreateTaskUseCasePort,
  FindTaskUseCasePort,
  ListTasksUseCasePort,
  UpdateTaskStatusUseCasePort,
  CompleteTaskUseCasePort,
  CancelTaskUseCasePort,
  ReactivateTaskUseCasePort
} from '../../../01-domain';
import { 
  CreateTaskRequestDTO,
  UpdateTaskRequestDTO,
  UpdateTaskStatusRequestDTO,
  TaskListQueryDTO,
  BulkTaskOperationDTO
} from '../../../02-application/dtos/task.dto';
import { ValidationException, NotFoundException, DomainException } from '../../../01-domain/exceptions/domain.exception';

/**
 * Task Controller
 * REST API controller that handles HTTP requests and delegates to use cases
 * This is a Driving Adapter in Hexagonal Architecture
 */
export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCasePort,
    private readonly findTaskUseCase: FindTaskUseCasePort,
    private readonly listTasksUseCase: ListTasksUseCasePort,
    private readonly updateTaskStatusUseCase: UpdateTaskStatusUseCasePort,
    private readonly completeTaskUseCase: CompleteTaskUseCasePort,
    private readonly cancelTaskUseCase: CancelTaskUseCasePort,
    private readonly reactivateTaskUseCase: ReactivateTaskUseCasePort
  ) {}

  /**
   * POST /api/tasks
   * Create a new task
   */
  async createTask(req: Request, res: Response): Promise<void> {
    try {
      const requestBody: CreateTaskRequestDTO = req.body;
      
      const result = await this.createTaskUseCase.execute(requestBody);
      
      res.status(201).json({
        success: true,
        data: result,
        message: 'Task created successfully'
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * GET /api/tasks/:id
   * Get a task by ID
   */
  async getTask(req: Request, res: Response): Promise<void> {
    try {
      const taskId = req.params.id;
      
      const result = await this.findTaskUseCase.execute({ id: taskId });
      
      if (!result) {
        res.status(404).json({
          success: false,
          error: 'Task not found'
        });
        return;
      }
      
      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * GET /api/tasks
   * List tasks with filtering and pagination
   */
  async listTasks(req: Request, res: Response): Promise<void> {
    try {
      const query: TaskListQueryDTO = req.query as any;
      
      const result = await this.listTasksUseCase.execute({
        status: query.status,
        limit: query.limit ? parseInt(query.limit) : undefined,
        offset: query.page && query.limit ? (parseInt(query.page) - 1) * parseInt(query.limit) : undefined,
        searchTerm: query.search
      });
      
      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * PUT /api/tasks/:id/status
   * Update task status
   */
  async updateTaskStatus(req: Request, res: Response): Promise<void> {
    try {
      const taskId = req.params.id;
      const requestBody: UpdateTaskStatusRequestDTO = req.body;
      
      const result = await this.updateTaskStatusUseCase.execute({
        id: taskId,
        status: requestBody.status
      });
      
      res.status(200).json({
        success: true,
        data: result,
        message: 'Task status updated successfully'
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * POST /api/tasks/:id/complete
   * Complete a task (shortcut endpoint)
   */
  async completeTask(req: Request, res: Response): Promise<void> {
    try {
      const taskId = req.params.id;
      
      const result = await this.completeTaskUseCase.execute({ id: taskId });
      
      res.status(200).json({
        success: true,
        data: result,
        message: 'Task completed successfully'
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * POST /api/tasks/:id/cancel
   * Cancel a task (shortcut endpoint)
   */
  async cancelTask(req: Request, res: Response): Promise<void> {
    try {
      const taskId = req.params.id;
      
      const result = await this.cancelTaskUseCase.execute({ id: taskId });
      
      res.status(200).json({
        success: true,
        data: result,
        message: 'Task cancelled successfully'
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * POST /api/tasks/:id/reactivate
   * Reactivate a cancelled task (shortcut endpoint)
   */
  async reactivateTask(req: Request, res: Response): Promise<void> {
    try {
      const taskId = req.params.id;
      
      const result = await this.reactivateTaskUseCase.execute({ id: taskId });
      
      res.status(200).json({
        success: true,
        data: result,
        message: 'Task reactivated successfully'
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * POST /api/tasks/bulk
   * Bulk operations on tasks
   */
  async bulkOperation(req: Request, res: Response): Promise<void> {
    try {
      const requestBody: BulkTaskOperationDTO = req.body;
      
      // This would require a new use case for bulk operations
      // For now, return a placeholder response
      res.status(501).json({
        success: false,
        error: 'Bulk operations not yet implemented'
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * Central error handling
   */
  private handleError(error: any, res: Response): void {
    console.error('Task Controller Error:', error);

    if (error instanceof ValidationException) {
      res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: error.message,
        type: 'ValidationError'
      });
    } else if (error instanceof NotFoundException) {
      res.status(404).json({
        success: false,
        error: 'Not Found',
        message: error.message,
        type: 'NotFoundError'
      });
    } else if (error instanceof DomainException) {
      res.status(400).json({
        success: false,
        error: 'Business Rule Violation',
        message: error.message,
        type: 'DomainError'
      });
    } else if (error instanceof SyntaxError && error.message.includes('JSON')) {
      res.status(400).json({
        success: false,
        error: 'Invalid JSON',
        message: 'Request body contains invalid JSON',
        type: 'JsonError'
      });
    } else {
      // Generic server error
      res.status(500).json({
        success: false,
        error: 'Internal Server Error',
        message: 'An unexpected error occurred',
        type: 'ServerError'
      });
    }
  }

  /**
   * Health check endpoint
   */
  async healthCheck(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      message: 'Task API is healthy',
      timestamp: new Date().toISOString()
    });
  }
}
