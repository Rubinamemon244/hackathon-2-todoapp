# """FastAPI backend for Hackathon II Todo App - Phase II."""

# from fastapi import FastAPI, Request
# from fastapi.middleware.cors import CORSMiddleware
# from fastapi.responses import JSONResponse
# from fastapi.exceptions import RequestValidationError
# from sqlmodel import SQLModel
# from sqlalchemy.exc import SQLAlchemyError

# from core.config import settings
# from db.session import engine


# # Create FastAPI application
# app = FastAPI(
#     title="Hackathon II Todo API",
#     description="RESTful task management API with JWT authentication",
#     version="1.0.0",
#     docs_url="/docs",
#     redoc_url="/redoc",
# )


# # Configure CORS middleware for frontend integration
# # This allows the Next.js frontend at localhost:3000 to make API calls
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=settings.CORS_ORIGINS,  # ["http://localhost:3000"]
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )


# @app.exception_handler(SQLAlchemyError)
# async def sqlalchemy_error_handler(request: Request, exc: SQLAlchemyError):
#     """
#     Global exception handler for SQLAlchemy/database errors.
    
#     Returns 503 Service Unavailable for database connection failures.
#     """
#     return JSONResponse(
#         status_code=503,
#         content={"detail": "Database service unavailable"},
#     )


# @app.exception_handler(RequestValidationError)
# async def validation_exception_handler(request: Request, exc: RequestValidationError):
#     """
#     Global exception handler for validation errors.
    
#     Returns 422 Unprocessable Entity with validation details.
#     FastAPI handles this by default, but we customize the format here.
#     """
#     return JSONResponse(
#         status_code=422,
#         content={"detail": "Validation error", "errors": exc.errors()},
#     )


# @app.on_event("startup")
# async def on_startup():
#     """
#     Startup event: Create database tables if they don't exist.
    
#     This ensures zero manual intervention for database setup.
#     Tables are created automatically on first startup.
#     """
#     async with engine.begin() as conn:
#         await conn.run_sync(SQLModel.metadata.create_all)


# @app.get("/health", tags=["Health"])
# async def health_check():
#     """
#     Health check endpoint for monitoring.
    
#     Returns:
#         {"status": "healthy", "db": "connected"} if database is accessible
        
#     Frontend can use this to verify backend readiness.
#     """
#     try:
#         # Test database connection with a simple query
#         from sqlmodel import text
#         with engine.connect() as conn:
#             result = conn.execute(text("SELECT 1"))
#             result.fetchone()
#         return {"status": "healthy", "db": "connected"}
#     except Exception as e:
#         return {"status": "unhealthy", "db": "disconnected", "error": str(e)}


# # Import and include task routes
# # Note: Import at the end to avoid circular dependencies
# from routes.tasks import router as tasks_router
# app.include_router(tasks_router)


# # Root endpoint
# @app.get("/", tags=["Root"])
# async def root():
#     """Root endpoint with API information."""
#     return {
#         "name": "Hackathon II Todo API",
#         "version": "1.0.0",
#         "docs": "/docs",
#         "health": "/health",
#         "api": "/api/tasks",
#     }

"""FastAPI backend for Hackathon II Todo App - Phase II."""

from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from sqlmodel import SQLModel
from sqlalchemy.exc import SQLAlchemyError

from core.config import settings
from db.session import engine  # Your DB engine

app = FastAPI(
    title="Hackathon II Todo API",
    description="RESTful Todo API with Better Auth JWT verification",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS for frontend (Next.js localhost:3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Add your frontend URL here
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Exception handlers (same as before)
@app.exception_handler(SQLAlchemyError)
async def sqlalchemy_error_handler(request: Request, exc: SQLAlchemyError):
    return JSONResponse(status_code=503, content={"detail": "Database unavailable"})

@app.exception_handler(RequestValidationError)
async def validation_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(status_code=422, content={"detail": "Validation error", "errors": exc.errors()})

# Startup: Create tables
@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)

# Health check
@app.get("/health", tags=["Health"])
async def health_check():
    try:
        from sqlmodel import text
        async with engine.begin() as conn:
            await conn.execute(text("SELECT 1"))
        return {"status": "healthy", "db": "connected"}
    except Exception as e:
        return {"status": "unhealthy", "error": str(e)}

# ------------------ AUTH PLACEHOLDER ROUTES FOR SWAGGER ------------------
# These are dummy endpoints just to show in Swagger like your reference screenshot
# Real sign-up/sign-in/logout happen on frontend with Better Auth
from fastapi import APIRouter, Body

auth_router = APIRouter(prefix="/api/auth", tags=["auth"])

@auth_router.post("/sign-up", summary="Sign Up (Frontend handled)")
async def sign_up(
    body: dict = Body(..., example={"email": "user@example.com", "password": "pass123", "name": "User"})
):
    """Placeholder: Actual sign-up is handled by Better Auth on frontend."""
    return {"message": "Sign up successful (frontend call)", "user": body.get("email")}

@auth_router.post("/sign-in", summary="Sign In (Frontend handled)")
async def sign_in(
    body: dict = Body(..., example={"email": "user@example.com", "password": "pass123"})
):
    """Placeholder: Actual sign-in is handled by Better Auth on frontend. Returns JWT."""
    return {"message": "Sign in successful (frontend call)", "token": "eyJhbGciOi... (JWT placeholder)"}

@auth_router.post("/logout", summary="Logout (Frontend handled)")
async def logout():
    """Placeholder: Logout clears session/token on frontend."""
    return {"message": "Logged out successfully"}

app.include_router(auth_router)

# Import tasks router (your existing one)
from routes.tasks import router as tasks_router
app.include_router(tasks_router)

# Root
@app.get("/", tags=["Root"])
async def root():
    return {
        "name": "Hackathon II Todo API",
        "docs": "/docs",
        "health": "/health",
        "auth": ["/api/auth/sign-up", "/api/auth/sign-in", "/api/auth/logout"],
    }
