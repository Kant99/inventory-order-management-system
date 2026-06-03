from sqlalchemy.orm import Session

from app.models.product import Product
from app.models.customer import Customer
from app.models.order import Order
from app.models.order_item import OrderItem


class InventoryService:

    @staticmethod
    def get_inventory(db: Session):
        return db.query(Product).all()