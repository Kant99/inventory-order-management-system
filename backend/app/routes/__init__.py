from app.routes.product_routes import router as product_router
from app.routes.customer_routes import router as customer_router
from app.routes.order_routes import router as order_router
from app.routes.inventory_routes import router as inventory_router

__all__ = [
    "product_router",
    "customer_router",
    "order_router",
    "inventory_router",
]