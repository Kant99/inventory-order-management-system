from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.database.init_db import create_tables
from app.routes.product_routes import router as product_router
from app.routes.customer_routes import router as customer_router
from app.routes.order_routes import router as order_router
from app.routes.inventory_routes import router as inventory_router
from app.core.exceptions import (
    NotFoundException,
    BadRequestException,
)

from app.core.exception_handlers import (
    not_found_exception_handler,
    bad_request_exception_handler,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_tables()
    yield


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(
    NotFoundException,
    not_found_exception_handler,
)

app.add_exception_handler(
    BadRequestException,
    bad_request_exception_handler,
)
# Route Registration
app.include_router(product_router)
app.include_router(customer_router)
app.include_router(order_router)
app.include_router(inventory_router)


@app.get("/")
def root():
    return {
        "message": "Inventory Management API",
        "version": settings.APP_VERSION
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }