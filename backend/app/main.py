from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
# from app.db.database import Base, engine
# from app.models.user import User
# from app.main import app
from app.api.v1.auth import router as auth_router
from app.db import Base, engine
from app.models import user


# Base.metadata.create_all(bind=engine)

app = FastAPI(
            title="Syngenta API",
                version="1.0.0"
                )

app.add_middleware(
            CORSMiddleware,
                allow_origins=["http://localhost:5173"],
                    allow_credentials=True,
                        allow_methods=["*"],
                            allow_headers=["*"],
                            )


@app.get("/")
def root():
        return {"message": "FastAPI backend is running"}


@app.get("/api/v1/health")
def health_check():
        return {"status": "ok"}

app.include_router(
    auth_router,
    prefix="/api/v1",
)