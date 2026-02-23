"""Task CRUD routes with JWT authentication and user isolation."""

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel import select, and_
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Literal
from datetime import datetime

from db.session import get_db
from auth.dependencies import get_current_user
from models.task import Task
from schemas.task import TaskCreate, TaskUpdate, TaskRead


router = APIRouter(prefix="/api", tags=["Tasks"])


@router.get("/tasks", response_model=List[TaskRead])
async def list_tasks(
    current_user_id: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
    status: Literal["all", "pending", "completed"] = "all",
    sort: Literal["created", "title"] = "created",
):
    """
    List all tasks belonging to the authenticated user with optional filtering and sorting.
    
    User isolation is enforced: only tasks where user_id == current_user_id are returned.
    
    Args:
        current_user_id: Extracted from JWT token's 'sub' claim
        db: Database session
        status: Filter by completion status (all, pending, completed)
        sort: Sort field (created, title)
        
    Returns:
        List of tasks owned by the current user, filtered and sorted as requested
    """
    # Build query with user isolation
    query = select(Task).where(Task.user_id == current_user_id)
    
    # Apply status filter
    if status == "pending":
        query = query.where(Task.completed == False)
    elif status == "completed":
        query = query.where(Task.completed == True)
    # "all" returns without additional filter
    
    # Apply sorting
    if sort == "created":
        query = query.order_by(Task.created_at.desc())
    elif sort == "title":
        query = query.order_by(Task.title.asc())
    
    results = await db.exec(query)
    tasks = results.all()
    return tasks


@router.post("/tasks", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
async def create_task(
    task_in: TaskCreate,
    current_user_id: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    Create a new task owned by the authenticated user.
    
    Args:
        task_in: TaskCreate schema with title (required) and description (optional)
        current_user_id: Extracted from JWT token's 'sub' claim
        db: Database session
        
    Returns:
        Created task with generated id and timestamps
    """
    # Create task with user_id from JWT (never from client)
    task = Task(
        user_id=current_user_id,
        title=task_in.title,
        description=task_in.description,
        completed=False,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow(),
    )
    
    db.add(task)
    await db.commit()
    await db.refresh(task)
    
    return task


@router.get("/tasks/{task_id}", response_model=TaskRead)
async def get_task(
    task_id: int,
    current_user_id: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    Get a single task by ID, enforcing user isolation.
    
    Returns 404 if task doesn't exist OR doesn't belong to the current user
    (to avoid information leakage about other users' tasks).
    
    Args:
        task_id: Task identifier
        current_user_id: Extracted from JWT token's 'sub' claim
        db: Database session
        
    Returns:
        Requested task if owned by current user
        
    Raises:
        HTTPException: 404 if task not found or doesn't belong to user
    """
    query = select(Task).where(
        and_(
            Task.id == task_id,
            Task.user_id == current_user_id
        )
    )
    result = await db.exec(query)
    task = result.first()
    
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    return task


@router.put("/tasks/{task_id}", response_model=TaskRead)
async def update_task(
    task_id: int,
    task_update: TaskUpdate,
    current_user_id: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    Update a task owned by the authenticated user.
    
    Partial updates are allowed - only provided fields are updated.
    The updated_at timestamp is automatically refreshed.
    
    Args:
        task_id: Task identifier
        task_update: TaskUpdate schema with optional fields
        current_user_id: Extracted from JWT token's 'sub' claim
        db: Database session
        
    Returns:
        Updated task
        
    Raises:
        HTTPException: 404 if task not found or doesn't belong to user
    """
    # Find task owned by current user
    query = select(Task).where(
        and_(
            Task.id == task_id,
            Task.user_id == current_user_id
        )
    )
    result = await db.exec(query)
    task = result.first()
    
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    # Update only provided fields (partial update)
    update_data = task_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(task, field, value)
    
    # Auto-update timestamp
    task.updated_at = datetime.utcnow()
    
    db.add(task)
    await db.commit()
    await db.refresh(task)
    
    return task


@router.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    task_id: int,
    current_user_id: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    Delete a task owned by the authenticated user.
    
    Returns 204 No Content on success.
    Returns 404 if task doesn't exist OR doesn't belong to the current user.
    
    Args:
        task_id: Task identifier
        current_user_id: Extracted from JWT token's 'sub' claim
        db: Database session
        
    Raises:
        HTTPException: 404 if task not found or doesn't belong to user
    """
    # Find task owned by current user
    query = select(Task).where(
        and_(
            Task.id == task_id,
            Task.user_id == current_user_id
        )
    )
    result = await db.exec(query)
    task = result.first()
    
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    # Delete task
    await db.delete(task)
    await db.commit()
    
    return None  # 204 No Content


@router.patch("/tasks/{task_id}/complete", response_model=TaskRead)
async def toggle_task_completion(
    task_id: int,
    current_user_id: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    Toggle the completion status of a task owned by the authenticated user.
    
    This is a convenience endpoint for quickly marking tasks as complete/incomplete.
    
    Args:
        task_id: Task identifier
        current_user_id: Extracted from JWT token's 'sub' claim
        db: Database session
        
    Returns:
        Task with toggled completed status
        
    Raises:
        HTTPException: 404 if task not found or doesn't belong to user
    """
    # Find task owned by current user
    query = select(Task).where(
        and_(
            Task.id == task_id,
            Task.user_id == current_user_id
        )
    )
    result = await db.exec(query)
    task = result.first()
    
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    # Toggle completion status
    task.completed = not task.completed
    task.updated_at = datetime.utcnow()
    
    db.add(task)
    await db.commit()
    await db.refresh(task)
    
    return task
