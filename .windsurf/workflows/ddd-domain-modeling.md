---
description: Model domain with DDD patterns
---
# Domain-Driven Design (DDD) Modeling Workflow

Model your domain using DDD patterns and tactical design.

## Step 1: Identify Bounded Contexts

- Identify core business capabilities
- Define boundaries between different domains
- Map out aggregate boundaries

## Step 2: Design Aggregates

Location: `src/01-domain/entities/`

```typescript
// Example: Order aggregate
export class Order {
  private readonly _id: OrderId;
  private _items: OrderItem[];
  private _status: OrderStatus;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  private constructor(props: OrderProps) {
    this._id = props.id;
    this._items = props.items;
    this._status = props.status;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(props: CreateOrderProps): Order {
    // Business rules validation
    if (props.items.length === 0) {
      throw new DomainException('Order must have at least one item');
    }
    return new Order({
      id: OrderId.createUnique(),
      items: props.items,
      status: OrderStatus.Pending(),
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  // Business methods
  confirm(): void {
    this._status.validateTransitionTo(OrderStatus.Confirmed());
    this._status = OrderStatus.Confirmed();
    this._updatedAt = new Date();
  }
}
```

## Step 3: Design Value Objects

Location: `src/01-domain/value-objects/`

```typescript
// Example: Money value object
export class Money implements ValueObject<number> {
  private readonly value: number;

  constructor(value: number) {
    if (value < 0) {
      throw new DomainException('Money cannot be negative');
    }
    this.value = value;
  }

  add(other: Money): Money {
    return new Money(this.value + other.value);
  }

  getValue(): number {
    return this.value;
  }
}
```

## Step 4: Design Domain Events

Location: `src/01-domain/events/`

```typescript
// Example: Order confirmed event
export class OrderConfirmedEvent extends BaseDomainEvent {
  constructor(orderId: string, totalAmount: number) {
    super(orderId, { totalAmount });
  }
}
```

## Step 5: Define Domain Services

Location: `src/01-domain/services/` (if needed)

Use domain services when an operation doesn't naturally belong to any entity.

## Key Patterns

- **Aggregate**: Group of related entities and value objects
- **Entity**: Has identity and lifecycle
- **Value Object**: No identity, immutable
- **Domain Event**: Something that happened in the domain
- **Factory**: Encapsulate complex creation logic
