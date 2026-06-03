from pydantic import BaseModel, ConfigDict


class InventoryResponse(BaseModel):
    product_id: int
    product_name: str
    sku: str
    stock_quantity: int

    model_config = ConfigDict(from_attributes=True)