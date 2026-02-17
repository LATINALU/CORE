# Clean Architecture Template

A comprehensive full-stack development template implementing **Clean Architecture + Hexagonal (Ports & Adapters) + DDD + SOLID** principles.

## 📁 Project Structure

```
core/
├── src/
│   ├── 01-domain/                    # THE CORE - Pure business logic
│   │   ├── entities/                 # Domain entities with identity
│   │   ├── value-objects/            # Immutable value objects
│   │   ├── events/                   # Domain events (DDD)
│   │   ├── ports/                    # Interfaces (Ports)
│   │   │   ├── input/                # Use case interfaces
│   │   │   └── output/               # Repository interfaces
│   │   ├── exceptions/               # Domain exceptions
│   │   └── index.ts                  # Domain exports
│   │
│   ├── 02-application/               # ORCHESTRATION - Use cases
│   │   ├── use-cases/                # Business use case implementations
│   │   ├── dtos/                     # Data transfer objects
│   │   ├── services/                 # Application services
│   │   └── index.ts                  # Application exports
│   │
│   └── 03-infrastructure/            # THE WORLD - Frameworks & tools
│       ├── adapters/
│       │   ├── persistence/          # Database adapters
│       │   └── external/             # External service adapters
│       ├── delivery/
│       │   ├── api-rest/             # REST API controllers
│       │   ├── cli/                  # CLI commands
│       │   └── ui/                   # UI components (React, Flutter)
│       ├── config/                   # Dependency injection
│       └── index.ts                  # Infrastructure exports
│
├── shared/                           # SHARED utilities
│   └── utils/                        # Common utilities
│
└── .windsurf/
    └── workflows/                    # Windsurf workflows
        ├── create-clean-architecture.md
        ├── tdd-workflow.md
        ├── hexagonal-ports.md
        ├── ddd-domain-modeling.md
        └── solid-principles.md
```

## 🎯 Architecture Principles

### 1. Clean Architecture Layers

| Layer | Responsibility | Dependencies |
|-------|---------------|--------------|
| **Domain** | Business rules, entities, value objects | None (pure) |
| **Application** | Use cases, orchestration | Domain only |
| **Infrastructure** | Frameworks, databases, APIs | All layers |
| **Shared** | Utilities, common code | None |

### 2. Hexagonal Architecture (Ports & Adapters)

```
┌─────────────────────────────────────────────────────────┐
│                    EXTERNAL WORLD                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │   REST API  │  │    React    │  │   PostgreSQL    │  │
│  └──────┬──────┘  └──────┬──────┘  └───────┬─────────┘  │
│         │                │                  │            │
│         ▼                ▼                  ▼            │
│  ┌─────────────────────────────────────────────────┐     │
│  │              DRIVING ADAPTERS                   │     │
│  │         (Controllers, UI Components)             │     │
│  └────────────────────┬────────────────────────────┘     │
│                       │                                  │
│              ┌────────┴────────┐                          │
│              │   INPUT PORTS   │                          │
│              │  (Use Cases)   │                          │
│              └───────┬────────┘                          │
│                      │                                  │
│         ┌────────────┴────────────┐                       │
│         │   APPLICATION LAYER    │                       │
│         │   (Use Case Impl.)     │                       │
│         └───────────┬────────────┘                       │
│                     │                                   │
│              ┌──────┴──────┐                            │
│              │  OUTPUT     │                            │
│              │   PORTS     │                            │
│              │ (Repos)     │                            │
│              └──────┬──────┘                            │
│                     │                                   │
│         ┌───────────┴───────────┐                       │
│         │   DOMAIN LAYER        │                       │
│         │  (Entities, VOs)      │                       │
│         └───────────────────────┘                       │
│                     │                                   │
│              ┌──────┴──────┐                            │
│              │  OUTPUT     │                            │
│              │  PORTS      │                            │
│              └──────┬──────┘                            │
│                     │                                   │
│         ┌───────────┴───────────┐                       │
│         │   DRIVEN ADAPTERS     │                       │
│         │ (Repositories, APIs)  │                       │
│         └───────────────────────┘                       │
│                       │                                   │
│         ┌─────────────┴─────────────┐                   │
│         │   INFRASTRUCTURE LAYER   │                   │
│         └───────────────────────────┘                   │
└─────────────────────────────────────────────────────────┘
```

### 3. Domain-Driven Design (DDD) Patterns

- **Entities**: Have identity and lifecycle (e.g., `Task`, `User`, `Order`)
- **Value Objects**: Immutable, no identity (e.g., `Money`, `Address`, `Email`)
- **Aggregates**: Group of related entities (e.g., `Order` with `OrderItems`)
- **Domain Events**: Something that happened (e.g., `OrderCreatedEvent`)
- **Repositories**: Persistence abstraction

### 4. SOLID Principles

- **S**ingle Responsibility: Each class has one reason to change
- **O**pen/Closed: Open for extension, closed for modification
- **L**iskov Substitution: Subtypes can replace base types
- **I**nterface Segregation: Small, focused interfaces
- **D**ependency Inversion: Depend on abstractions, not concretions

## 🚀 Quick Start

### 1. Create a New Feature

```bash
# Use the Windsurf workflow
# Run: /create-clean-architecture
```

### 2. Example: Creating a Task Feature

#### Step 1: Domain Entity
```typescript
// src/01-domain/entities/task.entity.ts
export class Task {
  private readonly _id: TaskId;
  private _title: TaskTitle;
  private _status: TaskStatus;
  
  static create(title: string): Task {
    // Business rules here
    return new Task(TaskId.createUnique(), TaskTitle.create(title), TaskStatus.Todo());
  }
}
```

#### Step 2: Value Objects
```typescript
// src/01-domain/value-objects/task-title.ts
export class TaskTitle extends BaseValueObject<string> {
  protected validate(): void {
    if (this.value.length > 100) {
      throw new ValidationException('Title too long');
    }
  }
}
```

#### Step 3: Ports (Interfaces)
```typescript
// src/01-domain/ports/output/task-repository.port.ts
export interface TaskRepositoryPort {
  save(task: Task): Promise<void>;
  findById(id: TaskId): Promise<Task | null>;
}
```

#### Step 4: Use Case
```typescript
// src/02-application/use-cases/create-task.usecase.ts
export class CreateTaskUseCase implements CreateTaskUseCasePort {
  constructor(private readonly taskRepository: TaskRepositoryPort) {}
  
  async execute(input: CreateTaskInputDTO): Promise<TaskOutputDTO> {
    const task = Task.create(input.title);
    await this.taskRepository.save(task);
    return this.mapToDTO(task);
  }
}
```

#### Step 5: Adapter (Infrastructure)
```typescript
// src/03-infrastructure/adapters/persistence/postgres-task.repository.adapter.ts
export class PostgresTaskRepositoryAdapter implements TaskRepositoryPort {
  async save(task: Task): Promise<void> {
    // SQL implementation
  }
}
```

#### Step 6: Dependency Injection
```typescript
// src/03-infrastructure/config/dependency-injection.ts
const taskRepository = new PostgresTaskRepositoryAdapter(db);
const createTaskUseCase = new CreateTaskUseCase(taskRepository);
```

## 🛠 Technology Stack Examples

### TypeScript/Node.js
```typescript
// Express Controller
export class TaskController {
  constructor(private readonly createTaskUseCase: CreateTaskUseCasePort) {}
  
  async create(req: Request, res: Response): Promise<void> {
    const result = await this.createTaskUseCase.execute(req.body);
    res.status(201).json(result);
  }
}
```

### React
```typescript
// Custom Hook
export function useTasks() {
  const [tasks, setTasks] = useState<BaseTaskDTO[]>([]);
  
  const createTask = async (request: CreateTaskRequestDTO) => {
    const response = await fetch('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(request)
    });
    const newTask = await response.json();
    setTasks(prev => [newTask, ...prev]);
  };
  
  return { tasks, createTask };
}
```

### Flutter
```dart
// Repository
class TaskRepository {
  final String baseUrl;
  final http.Client client;
  
  Future<List<BaseTaskDTO>> getAllTasks() async {
    final response = await client.get(Uri.parse('$baseUrl/tasks'));
    final data = json.decode(response.body);
    return (data['tasks'] as List).map((json) => BaseTaskDTO.fromJson(json)).toList();
  }
}
```

### Python (FastAPI)
```python
# FastAPI Router
router = APIRouter(prefix="/tasks", tags=["tasks"])

@router.post("/", response_model=TaskResponse)
async def create_task(request: CreateTaskRequest):
    return TaskResponse(
        id="generated-uuid",
        title=request.title,
        status="todo"
    )
```

## 📚 Workflows

### TDD Workflow
1. write_to_file failing test (Red)
2. Make test pass (Green)
3. Refactor with Clean Architecture (Refactor)

### Creating a New Feature
1. Define domain entities and value objects
2. Create ports (interfaces)
3. Implement use cases
4. Create adapters
5. Wire dependencies
6. Add UI components

## 🧪 Testing

### Unit Testing (Domain)
```typescript
describe('Task Entity', () => {
  it('should create task with todo status', () => {
    const task = Task.create('Test task');
    expect(task.status.isTodo()).toBe(true);
  });
});
```

### Integration Testing (Use Cases)
```typescript
describe('CreateTaskUseCase', () => {
  it('should create task and save to repository', async () => {
    const mockRepo = new MockTaskRepository();
    const useCase = new CreateTaskUseCase(mockRepo);
    
    const result = await useCase.execute({ title: 'Test' });
    
    expect(result.title).toBe('Test');
    expect(mockRepo.save).toHaveBeenCalled();
  });
});
```

## 📖 Best Practices

1. **Domain is pure**: No imports from outside the domain layer
2. **Ports are interfaces**: Define what, not how
3. **Adapters implement ports**: Each adapter implements one or more ports
4. **Dependency Injection**: Use constructor injection
5. **Immutable Value Objects**: Never modify, always create new
6. **Domain Events**: Publish events for state changes
7. **Single Responsibility**: Each class has one job

## 🔧 Configuration

### Environment Variables
```env
DATABASE_URL=postgresql://localhost:5432/db
API_PORT=3000
NODE_ENV=development
```

### Dependency Injection
```typescript
// Development
const container = createInMemoryContainer();

// Production
const container = createPostgresqlContainer(dbConnection);
```

## 📈 Benefits

- **Testability**: Easy to mock dependencies
- **Maintainability**: Clear separation of concerns
- **Flexibility**: Swap implementations easily
- **Scalability**: Clean structure for large projects
- **Team Collaboration**: Clear patterns for all developers

## 🤝 Contributing

1. Follow the Clean Architecture patterns
2. Add tests for new features
3. Update documentation
4. Use the provided workflows

## 📝 License

MIT License

---

Built with Clean Architecture + Hexagonal + DDD + SOLID principles
