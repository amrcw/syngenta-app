from pydantic_settings import BaseSettings, SettingsConfigDict


# class Settings(BaseSettings):
#     APP_NAME: str = "TaskFlow API"

#     DEBUG: bool = True

#     DATABASE_URL: str

#     SECRET_KEY: str

#     ALGORITHM: str = "HS256"

#     ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

#     model_config = SettingsConfigDict(
#         env_file=".env",
#         extra="ignore",
#     )


class Settings(BaseSettings):
    # ==========================
    # Database
    # ==========================
    DATABASE_URL: str
    # ==========================
    # Test Database
    # ==========================
    TEST_DATABASE_URL: str | None = None


    # ==========================
    # JWT Authentication
    # ==========================
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # ==========================
    # Application
    # ==========================
    APP_NAME: str = "TaskFlow API"
    DEBUG: bool = False

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )


settings = Settings()
