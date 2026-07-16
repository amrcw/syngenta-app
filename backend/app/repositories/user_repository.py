from sqlalchemy import select

from app.models.user import User
from app.repositories.base_repository import BaseRepository


class UserRepository(BaseRepository[User]):

    def get_by_email(self, email: str) -> User | None:
        statement = select(User).where(User.email == email)

        return self.db.scalar(statement)

    def create_user(
        self,
        name: str,
        email: str,
        hashed_password: str,
        role: str = "developer",
    ) -> User:

        user = User(
            name=name,
            email=email,
            hashed_password=hashed_password,
            role=role,
        )

        return self.add(user)
