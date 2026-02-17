import { 
  TaskRepositoryPort, 
  Task, 
  TaskId 
} from '../../../01-domain';
import { NotFoundException } from '../../../01-domain/exceptions/domain.exception';

/**
 * PostgreSQL Task Repository Adapter
 * Implementation of TaskRepositoryPort for PostgreSQL database
 * This adapter knows about SQL and database specifics but not about business logic
 * 
 * Note: This is a template implementation. You'll need to:
 * 1. Install appropriate PostgreSQL driver (pg, node-postgres, etc.)
 * 2. Set up database connection
 * 3. Create the actual database schema
 */

// Database model interface (anemic model for persistence)
interface TaskDatabaseModel {
  id: string;
  title: string;
  status: string;
  created_at: Date;
  updated_at: Date;
  completed_at?: Date;
  description?: string;
  due_date?: Date;
  priority?: string;
  tags?: string[];
  estimated_duration?: number;
}

export class PostgresqlTaskRepositoryAdapter implements TaskRepositoryPort {
  constructor(
    private readonly dbConnection: any, // Database connection pool/client
    private readonly tableName: string = 'tasks'
  ) {}

  async save(task: Task): Promise<void> {
    const query = `
      INSERT INTO ${this.tableName} (
        id, title, status, created_at, updated_at, completed_at
      ) VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        status = EXCLUDED.status,
        updated_at = EXCLUDED.updated_at,
        completed_at = EXCLUDED.completed_at
    `;

    const values = [
      task.id.getValue(),
      task.title.getValue(),
      task.status.getValue(),
      task.createdAt,
      task.updatedAt,
      task.completedAt || null
    ];

    try {
      await this.dbConnection.query(query, values);
    } catch (error) {
      throw new Error(`Failed to save task: ${error.message}`);
    }
  }

  async findById(id: TaskId): Promise<Task | null> {
    const query = `SELECT * FROM ${this.tableName} WHERE id = $1`;
    
    try {
      const result = await this.dbConnection.query(query, [id.getValue()]);
      
      if (result.rows.length === 0) {
        return null;
      }

      const taskData = this.mapRowToTaskModel(result.rows[0]);
      
      // Reconstitute the domain entity from database data
      return Task.restore(
        taskData.id,
        taskData.title,
        taskData.status,
        taskData.createdAt,
        taskData.updatedAt,
        taskData.completedAt
      );
    } catch (error) {
      throw new Error(`Failed to find task by ID: ${error.message}`);
    }
  }

  async findAll(): Promise<Task[]> {
    const query = `SELECT * FROM ${this.tableName} ORDER BY created_at DESC`;
    
    try {
      const result = await this.dbConnection.query(query);
      
      return result.rows.map(row => {
        const taskData = this.mapRowToTaskModel(row);
        return Task.restore(
          taskData.id,
          taskData.title,
          taskData.status,
          taskData.createdAt,
          taskData.updatedAt,
          taskData.completedAt
        );
      });
    } catch (error) {
      throw new Error(`Failed to find all tasks: ${error.message}`);
    }
  }

  async findByStatus(status: string): Promise<Task[]> {
    const query = `SELECT * FROM ${this.tableName} WHERE status = $1 ORDER BY created_at DESC`;
    
    try {
      const result = await this.dbConnection.query(query, [status]);
      
      return result.rows.map(row => {
        const taskData = this.mapRowToTaskModel(row);
        return Task.restore(
          taskData.id,
          taskData.title,
          taskData.status,
          taskData.createdAt,
          taskData.updatedAt,
          taskData.completedAt
        );
      });
    } catch (error) {
      throw new Error(`Failed to find tasks by status: ${error.message}`);
    }
  }

  async findPending(): Promise<Task[]> {
    const query = `SELECT * FROM ${this.tableName} WHERE status IN ('todo', 'in_progress') ORDER BY created_at DESC`;
    
    try {
      const result = await this.dbConnection.query(query);
      
      return result.rows.map(row => {
        const taskData = this.mapRowToTaskModel(row);
        return Task.restore(
          taskData.id,
          taskData.title,
          taskData.status,
          taskData.createdAt,
          taskData.updatedAt,
          taskData.completedAt
        );
      });
    } catch (error) {
      throw new Error(`Failed to find pending tasks: ${error.message}`);
    }
  }

  async findCompleted(): Promise<Task[]> {
    const query = `SELECT * FROM ${this.tableName} WHERE status = 'done' ORDER BY completed_at DESC`;
    
    try {
      const result = await this.dbConnection.query(query);
      
      return result.rows.map(row => {
        const taskData = this.mapRowToTaskModel(row);
        return Task.restore(
          taskData.id,
          taskData.title,
          taskData.status,
          taskData.createdAt,
          taskData.updatedAt,
          taskData.completedAt
        );
      });
    } catch (error) {
      throw new Error(`Failed to find completed tasks: ${error.message}`);
    }
  }

  async deleteById(id: TaskId): Promise<void> {
    const query = `DELETE FROM ${this.tableName} WHERE id = $1`;
    
    try {
      const result = await this.dbConnection.query(query, [id.getValue()]);
      
      if (result.rowCount === 0) {
        throw new NotFoundException('Task', id.getValue());
      }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new Error(`Failed to delete task: ${error.message}`);
    }
  }

  async exists(id: TaskId): Promise<boolean> {
    const query = `SELECT 1 FROM ${this.tableName} WHERE id = $1 LIMIT 1`;
    
    try {
      const result = await this.dbConnection.query(query, [id.getValue()]);
      return result.rows.length > 0;
    } catch (error) {
      throw new Error(`Failed to check if task exists: ${error.message}`);
    }
  }

  async countByStatus(status: string): Promise<number> {
    const query = `SELECT COUNT(*) as count FROM ${this.tableName} WHERE status = $1`;
    
    try {
      const result = await this.dbConnection.query(query, [status]);
      return parseInt(result.rows[0].count);
    } catch (error) {
      throw new Error(`Failed to count tasks by status: ${error.message}`);
    }
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Task[]> {
    const query = `
      SELECT * FROM ${this.tableName} 
      WHERE created_at >= $1 AND created_at <= $2 
      ORDER BY created_at DESC
    `;
    
    try {
      const result = await this.dbConnection.query(query, [startDate, endDate]);
      
      return result.rows.map(row => {
        const taskData = this.mapRowToTaskModel(row);
        return Task.restore(
          taskData.id,
          taskData.title,
          taskData.status,
          taskData.createdAt,
          taskData.updatedAt,
          taskData.completedAt
        );
      });
    } catch (error) {
      throw new Error(`Failed to find tasks by date range: ${error.message}`);
    }
  }

  async searchByTitle(searchTerm: string): Promise<Task[]> {
    const query = `
      SELECT * FROM ${this.tableName} 
      WHERE title ILIKE $1 
      ORDER BY created_at DESC
    `;
    
    try {
      const result = await this.dbConnection.query(query, [`%${searchTerm}%`]);
      
      return result.rows.map(row => {
        const taskData = this.mapRowToTaskModel(row);
        return Task.restore(
          taskData.id,
          taskData.title,
          taskData.status,
          taskData.createdAt,
          taskData.updatedAt,
          taskData.completedAt
        );
      });
    } catch (error) {
      throw new Error(`Failed to search tasks by title: ${error.message}`);
    }
  }

  /**
   * Map database row to TaskDatabaseModel
   */
  private mapRowToTaskModel(row: any): TaskDatabaseModel {
    return {
      id: row.id,
      title: row.title,
      status: row.status,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
      completedAt: row.completed_at ? new Date(row.completed_at) : undefined,
      description: row.description,
      dueDate: row.due_date ? new Date(row.due_date) : undefined,
      priority: row.priority,
      tags: row.tags,
      estimatedDuration: row.estimated_duration
    };
  }

  /**
   * Create the tasks table if it doesn't exist
   */
  async createTableIfNotExists(): Promise<void> {
    const query = `
      CREATE TABLE IF NOT EXISTS ${this.tableName} (
        id VARCHAR(36) PRIMARY KEY,
        title VARCHAR(100) NOT NULL,
        status VARCHAR(20) NOT NULL CHECK (status IN ('todo', 'in_progress', 'done', 'cancelled')),
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP NULL,
        description TEXT,
        due_date TIMESTAMP NULL,
        priority VARCHAR(10) CHECK (priority IN ('low', 'medium', 'high')),
        tags JSONB,
        estimated_duration INTEGER
      );
      
      CREATE INDEX IF NOT EXISTS idx_tasks_status ON ${this.tableName} (status);
      CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON ${this.tableName} (created_at);
      CREATE INDEX IF NOT EXISTS idx_tasks_title ON ${this.tableName} (title);
    `;

    try {
      await this.dbConnection.query(query);
    } catch (error) {
      throw new Error(`Failed to create table: ${error.message}`);
    }
  }
}
