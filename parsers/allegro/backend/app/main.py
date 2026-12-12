# app/main.py
import socketio
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import parsing, logs, products, sellers, categories, statistics, status, ebay
from app.services.websocket_service import sio

# Constants
ALLOWED_ORIGINS = ["*"]
CORS_OPTIONS = {
    "allow_origins": ALLOWED_ORIGINS,
    "allow_credentials": True,
    "allow_methods": ["*"],
    "allow_headers": ["*"],
}


def configure_middleware(app: FastAPI) -> None:
    """Configures CORS middleware for the application."""
    app.add_middleware(
        CORSMiddleware,
        allow_origins=CORS_OPTIONS["allow_origins"],
        allow_credentials=CORS_OPTIONS["allow_credentials"],
        allow_methods=CORS_OPTIONS["allow_methods"],
        allow_headers=CORS_OPTIONS["allow_headers"],
    )


def configure_routes(app: FastAPI) -> None:
    """Includes all routers into the application."""
    app.include_router(parsing.router)
    app.include_router(logs.router)
    app.include_router(products.router)
    app.include_router(sellers.router)
    app.include_router(categories.router)
    # Include statistics with a prefix for clarity in API structure
    app.include_router(statistics.router, prefix="/statistics")
    app.include_router(status.router)
    app.include_router(ebay.router)


# Application Setup
app = FastAPI()
configure_middleware(app)
configure_routes(app)

# WebSocket Application
app_sio = socketio.ASGIApp(sio, other_asgi_app=app)
