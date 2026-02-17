/**
 * Domain Event Interface
 * Base interface for all domain events in DDD pattern
 */
export interface DomainEvent {
  /**
   * Unique identifier for the event
   */
  readonly eventId: string;
  
  /**
   * Timestamp when the event occurred
   */
  readonly occurredOn: Date;
  
  /**
   * Type/name of the event
   */
  readonly eventType: string;
  
  /**
   * Aggregate ID that generated the event
   */
  readonly aggregateId: string;
  
  /**
   * Event data payload
   */
  readonly data: any;
  
  /**
   * Event version for schema evolution
   */
  readonly version: number;
}

/**
 * Abstract base class for domain events
 */
export abstract class BaseDomainEvent implements DomainEvent {
  public readonly eventId: string;
  public readonly occurredOn: Date;
  public readonly aggregateId: string;
  public readonly data: any;
  public readonly version: number = 1;

  constructor(aggregateId: string, data?: any) {
    this.eventId = this.generateEventId();
    this.occurredOn = new Date();
    this.aggregateId = aggregateId;
    this.data = data;
  }

  get eventType(): string {
    return this.constructor.name;
  }

  private generateEventId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}
