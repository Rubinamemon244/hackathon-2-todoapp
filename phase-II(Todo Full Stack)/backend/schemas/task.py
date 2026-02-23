"""Pydantic schemas for task request/response validation."""

from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class TaskCreate(BaseModel):
    """Schema for creating a new task."""
    
    title: str = Field(..., min_length=1, max_length=200, description="Task title (required)")
    description: Optional[str] = Field(default=None, max_length=1000, description="Task description (optional)")
    
    class Config:
        json_schema_extra = {
            "example": {
                "title": "Buy groceries",
                "description": "Milk, eggs, bread"
            }
        }


class TaskUpdate(BaseModel):
    """Schema for updating an existing task (partial updates allowed)."""
    
    title: Optional[str] = Field(default=None, min_length=1, max_length=200, description="Task title (optional)")
    description: Optional[str] = Field(default=None, max_length=1000, description="Task description (optional)")
    completed: Optional[bool] = Field(default=None, description="Completion status (optional)")
    
    class Config:
        json_schema_extra = {
            "example": {
                "title": "Updated title",
                "completed": True
            }
        }


class TaskRead(BaseModel):
    """Schema for reading task data (full task with all fields)."""
    
    id: int
    user_id: str
    title: str
    description: Optional[str]
    completed: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
        json_schema_extra = {
            "example": {
                "id": 1,
                "user_id": "user-123",
                "title": "Buy groceries",
                "description": "Milk, eggs, bread",
                "completed": False,
                "created_at": "2026-02-23T10:00:00Z",
                "updated_at": "2026-02-23T10:00:00Z"
            }
        }
