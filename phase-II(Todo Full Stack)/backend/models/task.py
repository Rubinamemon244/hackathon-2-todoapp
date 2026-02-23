"""Task model with user isolation for multi-tenant todo app."""

from sqlmodel import SQLModel, Field, Index
from datetime import datetime
from typing import Optional


class Task(SQLModel, table=True):
    """
    Task entity representing a todo item belonging to a specific user.
    
    User isolation is enforced via user_id field - every query MUST filter by user_id
    extracted from JWT token's 'sub' claim.
    """
    
    __tablename__ = "tasks"
    
    # Primary key
    id: Optional[int] = Field(default=None, primary_key=True)
    
    # User isolation - extracted from JWT 'sub' claim, never from client
    user_id: str = Field(..., index=True, max_length=255, description="Owner's user ID from JWT sub claim")
    
    # Task fields
    title: str = Field(..., max_length=200, description="Task title (required)")
    description: Optional[str] = Field(default=None, max_length=1000, description="Task description (optional)")
    
    # Status
    completed: bool = Field(default=False, description="Completion status")
    
    # Timestamps - auto-managed
    created_at: datetime = Field(default_factory=datetime.utcnow, description="Creation timestamp")
    updated_at: datetime = Field(default_factory=datetime.utcnow, description="Last update timestamp")
    
    # Indexes for query performance
    __table_args__ = (
        Index("idx_tasks_user_id", "user_id"),
        Index("idx_tasks_completed", "completed"),
    )
