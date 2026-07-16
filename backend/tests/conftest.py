import os
from collections.abc import Generator

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from dotenv import load_dotenv

load_dotenv(".env.test", override=True)

# os.environ["DATABASE_URL"] = (
#     "postgresql://syngenta_user:syngenta_password@postgres:5432/" "syngenta_test_db"
# )

# TEST_DATABASE_URL = os.environ["DATABASE_URL"]


DATABASE_URL = os.environ["DATABASE_URL"]

# TEST_DATABASE_URL = os.getenv(
#     "TEST_DATABASE_URL",
#     "postgresql://syngenta_user:syngenta_password@postgres:5432/syngenta_test_db",
# )

# os.environ["DATABASE_URL"] = TEST_DATABASE_URL

from app.db.base import Base  # noqa: E402
from app.db.database import get_db  # noqa: E402
from app.main import app  # noqa: E402



test_engine = create_engine(DATABASE_URL)

TestingSessionLocal = sessionmaker(
    bind=test_engine,
    autocommit=False,
    autoflush=False,
)


@pytest.fixture(scope="session", autouse=True)
def prepare_test_database() -> Generator[None, None, None]:
    Base.metadata.drop_all(bind=test_engine)
    Base.metadata.create_all(bind=test_engine)

    yield

    Base.metadata.drop_all(bind=test_engine)


@pytest.fixture
def db_session() -> Generator[Session, None, None]:
    connection = test_engine.connect()
    transaction = connection.begin()

    session = TestingSessionLocal(bind=connection)

    try:
        yield session
    finally:
        session.close()
        transaction.rollback()
        connection.close()


@pytest.fixture
def client(db_session: Session) -> Generator[TestClient, None, None]:
    def override_get_db() -> Generator[Session, None, None]:
        yield db_session

    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as test_client:
        yield test_client

    app.dependency_overrides.clear()
