import { 
  CreateTaskUseCase,
  FindTaskUseCase,
  ListTasksUseCase,
  UpdateTaskStatusUseCase,
  CompleteTaskUseCase,
  CancelTaskUseCase,
  ReactivateTaskUseCase
} from '../../02-application';
import { 
  TaskRepositoryPort,
  CreateTaskUseCasePort,
  FindTaskUseCasePort,
  ListTasksUseCasePort,
  UpdateTaskStatusUseCasePort,
  CompleteTaskUseCasePort,
  CancelTaskUseCasePort,
  ReactivateTaskUseCasePort
} from '../../01-domain';
import { 
  InMemoryTaskRepositoryAdapter,
  PostgresqlTaskRepositoryAdapter 
} from '../adapters/persistence';
import { TaskController } from '../delivery/api-rest/task.controller';

/**
 * Dependency Injection Container
 * Configures and provides all dependencies following Clean Architecture principles
 * This is where we wire up our adapters to the ports
 */

export interface AppContainer {
  // Repository
  taskRepository: TaskRepositoryPort;
  
  // Use Cases
  createTaskUseCase: CreateTaskUseCasePort;
  findTaskUseCase: FindTaskUseCasePort;
  listTasksUseCase: ListTasksUseCasePort;
  updateTaskStatusUseCase: UpdateTaskStatusUseCasePort;
  completeTaskUseCase: CompleteTaskUseCasePort;
  cancelTaskUseCase: CancelTaskUseCasePort;
  reactivateTaskUseCase: ReactivateTaskUseCasePort;
  
  // Controllers
  taskController: TaskController;
}

/**
 * Create container with in-memory repository (for testing/development)
 */
export function createInMemoryContainer(): AppContainer {
  // Infrastructure Layer - Adapters
  const taskRepository = new InMemoryTaskRepositoryAdapter();
  
  // Seed with sample data for development
  taskRepository.seedWithSampleData().catch(console.error);
  
  // Application Layer - Use Cases
  const createTaskUseCase = new CreateTaskUseCase(taskRepository);
  const findTaskUseCase = new FindTaskUseCase(taskRepository);
  const listTasksUseCase = new ListTasksUseCase(taskRepository);
  const updateTaskStatusUseCase = new UpdateTaskStatusUseCase(taskRepository);
  const completeTaskUseCase = new CompleteTaskUseCase(taskRepository);
  const cancelTaskUseCase = new CancelTaskUseCase(taskRepository);
  const reactivateTaskUseCase = new ReactivateTaskUseCase(taskRepository);
  
  // Infrastructure Layer - Controllers (Driving Adapters)
  const taskController = new TaskController(
    createTaskUseCase,
    findTaskUseCase,
    listTasksUseCase,
    updateTaskStatusUseCase,
    completeTaskUseCase,
    cancelTaskUseCase,
    reactivateTaskUseCase
  );
  
  return {
    taskRepository,
    createTaskUseCase,
    findTaskUseCase,
    listTasksUseCase,
    updateTaskStatusUseCase,
    completeTaskUseCase,
    cancelTaskUseCase,
    reactivateTaskUseCase,
    taskController
  };
}

/**
 * Create container with PostgreSQL repository (for production)
 */
export function createPostgresqlContainer(dbConnection: any): AppContainer {
  // Infrastructure Layer - Adapters
  const taskRepository = new PostgresqlTaskRepositoryAdapter(dbConnection);
  
  // Create table if it doesn't exist
  taskRepository.createTableIfNotExists().catch(console.error);
  
  // Application Layer - Use Cases
  const createTaskUseCase = new CreateTaskUseCase(taskRepository);
  const findTaskUseCase = new FindTaskUseCase(taskRepository);
  const listTasksUseCase = new ListTasksUseCase(taskRepository);
  const updateTaskStatusUseCase = new UpdateTaskStatusUseCase(taskRepository);
  const completeTaskUseCase = new CompleteTaskUseCase(taskRepository);
  const cancelTaskUseCase = new CancelTaskUseCase(taskRepository);
  const reactivateTaskUseCase = new ReactivateTaskUseCase(taskRepository);
  
  // Infrastructure Layer - Controllers (Driving Adapters)
  const taskController = new TaskController(
    createTaskUseCase,
    findTaskUseCase,
    listTasksUseCase,
    updateTaskStatusUseCase,
    completeTaskUseCase,
    cancelTaskUseCase,
    reactivateTaskUseCase
  );
  
  return {
    taskRepository,
    createTaskUseCase,
    findTaskUseCase,
    listTasksUseCase,
    updateTaskStatusUseCase,
    completeTaskUseCase,
    cancelTaskUseCase,
    reactivateTaskUseCase,
    taskController
  };
}

/**
 * Factory function to create the appropriate container based on environment
 */
export function createContainer(env: 'development' | 'test' | 'production' = 'development', dbConnection?: any): AppContainer {
  switch (env) {
    case 'test':
    case 'development':
      return createInMemoryContainer();
    case 'production':
      if (!dbConnection) {
        throw new Error('Database connection is required for production environment');
      }
      return createPostgresqlContainer(dbConnection);
    default:
      return createInMemoryContainer();
  }
}

/**
 * Singleton pattern for the container (optional)
 */
let containerInstance: AppContainer | null = null;

export function getContainer(env?: 'development' | 'test' | 'production', dbConnection?: any): AppContainer {
  if (!containerInstance) {
    containerInstance = createContainer(env, dbConnection);
  }
  return containerInstance;
}

/**
 * Reset the singleton container (useful for testing)
 */
export function resetContainer(): void {
  containerInstance = null;
}
