from app.database.base import Base
from app.database.session import engine

from app.models.product import Product
from app.models.customer import Customer
from app.models.order import Order
from app.models.order_item import OrderItem


def create_tables():
    Base.metadata.create_all(bind=engine)