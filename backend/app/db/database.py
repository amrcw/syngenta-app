from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.core.config import settings


class Base(DeclarativeBase):
    """Base class for all SQLAlchemy models."""
    pass

# DATABASE_URL = "postgresql://syngenta_user:syngenta_password@localhost:5432/syngenta_db"

engine = create_engine(
    settings.DATABASE_URL,
    echo=settings.DEBUG,
    pool_pre_ping=True,
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base = declarative_base()


def get_db() -> Generator[Session, None, None]:
    """
    Dependency used by FastAPI.
    Creates one database session per request.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
