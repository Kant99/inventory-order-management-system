from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.inventory import InventoryResponse
from app.services.inventory_service import InventoryService

router = APIRouter(
    prefix="/inventory",
    tags=["Inventory"],
)


@router.get("/", response_model=list[InventoryResponse])
def get_inventory(
    db: Session = Depends(get_db),
):
    products = InventoryService.get_inventory(db)

    return [
        {
            "product_id": product.id,
            "product_name": product.name,
            "sku": product.sku,
            "stock_quantity": product.stock_quantity,
        }
        for product in products
    ]