from fastapi import APIRouter, HTTPException, Depends, Query
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
from enum import Enum

router = APIRouter(prefix="/tasks", tags=["tasks"])

class TaskStatusEnum(str, Enum):
    TODO = "todo"
    IN_PROGRESS = "in_progress"
    DONE = "done"
    CANCELLED = "cancelled"

class TaskPriorityEnum(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"

class CreateTaskRequest(BaseModel):
    title: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = None
    due_date: Optional[datetime] = None
    priority: Optional[TaskPriorityEnum] = None
    tags: Optional[List[str]] = None

class UpdateTaskStatusRequest(BaseModel):
    status: TaskStatusEnum

class TaskResponse(BaseModel):
    id: str
    title: str
    status: str
    created_at: datetime
    updated_at: datetime
    completed_at: Optional[datetime] = None

class TaskListResponse(BaseModel):
    tasks: List[TaskResponse]
    total: int
    has_more: bool

class ErrorResponse(BaseModel):
    error: str
    message: str
    type: str

@router.post("/", response_model=TaskResponse, status_code=201)
async def create_task(request: CreateTaskRequest):
    """
    Create a new task following Clean Architecture principles.
    """
    return TaskResponse(
        id="generated-uuid",
        title=request.title,
        status=TaskStatusEnum.TODO.value,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )

@router.get("/", response_model=TaskListResponse)
async def list_tasks(
    status: Optional[TaskStatusEnum] = None,
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    search: Optional[str] = None
):
    """
    List tasks with optional filtering and pagination.
    """
    return TaskListResponse(
        tasks=[],
        total=0,
        has_more=False
    )

@router.get("/{task_id}", response_model=TaskResponse)
async def get_task(task_id: str):
    """
    Get a task by ID.
    """
    return TaskResponse(
        id=task_id,
        title="Sample Task",
        status=TaskStatusEnum.TODO.value,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )

@router.put("/{task_id}/status", response_model=TaskResponse)
async def update_task_status(task_id: str, request: UpdateTaskStatusRequest):
    """
    Update task status.
    """
    return TaskResponse(
        id=task_id,
        title="Sample Task",
        status=request.status.value,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )

@router.post("/{task_id}/complete", response_model=TaskResponse)
async def complete_task(task_id: str):
    """
    Complete a task (shortcut endpoint).
    """
    return TaskResponse(
        id=task_id,
        title="Sample Task",
        status=TaskStatusEnum.DONE.value,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow(),
        completed_at=datetime.utcnow()
    )

@router.post("/{task_id}/cancel", response_model=TaskResponse)
async def cancel_task(task_id: str):
    """
    Cancel a task.
    """
    return TaskResponse(
        id=task_id,
        title="Sample Task",
        status=TaskStatusEnum.CANCELLED.value,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )

@router.post("/{task_id}/reactivate", response_model=TaskResponse)
async def reactivate_task(task_id: str):
    """
    Reactivate a cancelled task.
    """
    return TaskResponse(
        id=task_id,
        title="Sample Task",
        status=TaskStatusEnum.TODO.value,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )

@router.delete("/{task_id}", status_code=204)
async def delete_task(task_id: str):
    """
    Delete a task.
    """
    return None
