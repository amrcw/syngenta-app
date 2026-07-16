"""
Import every SQLAlchemy model here.

Alembic uses this file to discover metadata.
"""

from app.db.database import Base

# Import all models here
from app.models.user import User
from app.models.project import Project
from app.models.task import Task
from app.models.comment import Comment


__all__ = [
    "Base",
    "User",
    "Project",
    "Task",
    "Comment",
]
