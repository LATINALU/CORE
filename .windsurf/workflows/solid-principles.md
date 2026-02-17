---
description: Apply SOLID principles in code
---
# SOLID Principles Implementation Guide

Apply SOLID principles to maintain clean, maintainable code.

## Single Responsibility Principle (SRP)

Each class should have one reason to change.

```typescript
// ❌ Bad: Multiple responsibilities
class User {
  validate(): boolean { /* validation */ }
  save(): void { /* database */ }
  sendEmail(): void { /* email */ }
}

// ✅ Good: Separate responsibilities
class UserValidator { validate(user: User): boolean }
class UserRepository { save(user: User): void }
class EmailService { sendEmail(user: User): void }
```

## Open/Closed Principle (OCP)

Software entities should be open for extension, closed for modification.

```typescript
// ✅ Good: Open for extension via inheritance
abstract class PaymentProcessor {
  abstract process(amount: number): Promise<void>;
}

class CreditCardProcessor extends PaymentProcessor {
  process(amount: number): Promise<void> { /* credit card logic */ }
}

class PayPalProcessor extends PaymentProcessor {
  process(amount: number): Promise<void> { /* PayPal logic */ }
}
```

## Liskov Substitution Principle (LSP)

Subtypes must be substitutable for their base types.

```typescript
// ✅ Good: Subtypes can replace base types
class Bird { fly(): void {} }
class Sparrow extends Bird { fly(): void {} }
class Penguin extends Bird { /* Override with appropriate behavior */ }
```

## Interface Segregation Principle (ISP)

Clients should not be forced to depend on interfaces they don't use.

```typescript
// ❌ Bad: Fat interface
interface Worker {
  work(): void;
  eat(): void;
  sleep(): void;
}

// ✅ Good: Segregated interfaces
interface Workable { work(): void; }
interface Eatable { eat(): void; }
interface Sleepable { sleep(): void; }
```

## Dependency Inversion Principle (DIP)

Depend on abstractions, not concretions.

```typescript
// ✅ Good: Depend on interface, not concrete class
interface Logger {
  log(message: string): void;
}

class Application {
  constructor(private logger: Logger) {} // Depends on abstraction
}
```
