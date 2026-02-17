---
description: Create new feature with Clean Architecture
---
# Create New Feature with Clean Architecture

This workflow creates a new feature following Clean Architecture + Hexagonal + DDD + SOLID principles.

## Steps

1. **Create Domain Layer Components**
   - Create entity in `src/01-domain/entities/`
   - Create value objects in `src/01-domain/value-objects/`
   - Define ports (interfaces) in `src/01-domain/ports/`
   - Add domain events in `src/01-domain/events/`
   - Add exceptions in `src/01-domain/exceptions/`

2. **Create Application Layer Components**
   - Create use cases in `src/02-application/use-cases/`
   - Create DTOs in `src/02-application/dtos/`
   - Add application services in `src/02-application/services/`

3. **Create Infrastructure Layer Components**
   - Create repository adapters in `src/03-infrastructure/adapters/persistence/`
   - Create API controllers in `src/03-infrastructure/delivery/api-rest/`
   - Update dependency injection in `src/03-infrastructure/config/`

4. **Create UI Layer Components**
   - Add React hooks in `src/03-infrastructure/delivery/ui/react/`
   - Add Flutter repositories in `src/03-infrastructure/delivery/ui/flutter/`
   - Add Python routes in `src/03-infrastructure/delivery/api-rest/python/`

5. **Update Index Files**
   - Update domain index: `src/01-domain/index.ts`
   - Update application index: `src/02-application/index.ts`
   - Update infrastructure index: `src/03-infrastructure/index.ts`

## Naming Conventions

- **Entities**: PascalCase (e.g., `TaskEntity`, `UserEntity`)
- **Value Objects**: PascalCase with descriptive name (e.g., `EmailAddress`, `MoneyAmount`)
- **Use Cases**: Verb + Noun + UseCase (e.g., `CreateUserUseCase`, `UpdateOrderStatusUseCase`)
- **Ports**: Descriptive + Port (e.g., `UserRepositoryPort`, `PaymentGatewayPort`)
- **Adapters**: Technology + Entity + Adapter (e.g., `PostgresUserRepositoryAdapter`)

## Example

```typescript
// Domain Entity
src/01-domain/entities/user.entity.ts

// Application Use Case
src/02-application/use-cases/create-user.usecase.ts

// Infrastructure Adapter
src/03-infrastructure/adapters/persistence/postgres-user.repository.adapter.ts
```
