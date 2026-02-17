---
description: Create Hexagonal Architecture ports and adapters
---
# Hexagonal Ports & Adapters Workflow

Create ports (interfaces) and adapters (implementations) following Hexagonal Architecture.

## Step 1: Define Input Ports (Use Case Interfaces)

Location: `src/01-domain/ports/input/`

```typescript
// Example: create-user.usecase.ts
export interface CreateUserInputDTO {
  email: string;
  name: string;
  password: string;
}

export interface CreateUserOutputDTO {
  id: string;
  email: string;
  createdAt: string;
}

export interface CreateUserUseCasePort {
  execute(input: CreateUserInputDTO): Promise<CreateUserOutputDTO>;
}
```

## Step 2: Define Output Ports (Repository Interfaces)

Location: `src/01-domain/ports/output/`

```typescript
// Example: user-repository.port.ts
import { User } from '../../entities/user.entity';

export interface UserRepositoryPort {
  save(user: User): Promise<void>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  deleteById(id: string): Promise<void>;
}
```

## Step 3: Implement Adapters (Infrastructure)

Location: `src/03-infrastructure/adapters/persistence/`

```typescript
// Example: postgres-user.repository.adapter.ts
export class PostgresUserRepositoryAdapter implements UserRepositoryPort {
  constructor(private readonly db: DatabaseClient) {}
  
  async save(user: User): Promise<void> {
    // Implementation
  }
  
  async findById(id: string): Promise<User | null> {
    // Implementation
  }
}
```

## Dependency Injection

Update `src/03-infrastructure/config/dependency-injection.ts`:

```typescript
const userRepository = new PostgresUserRepositoryAdapter(dbConnection);
const createUserUseCase = new CreateUserUseCase(userRepository);
```

## Key Principles

- Ports are defined in Domain layer (interfaces only)
- Adapters are implemented in Infrastructure layer
- Application layer depends on ports, not concrete implementations
- Easy to swap adapters (e.g., Postgres → MongoDB)
