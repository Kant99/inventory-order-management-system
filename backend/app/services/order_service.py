from sqlalchemy.orm import Session
from app.core.exceptions import (
    NotFoundException,
    BadRequestException,
)
from app.models.product import Product
from app.models.customer import Customer
from app.models.order import Order
from app.models.order_item import OrderItem
from app.schemas.order import OrderCreate


class OrderService:

    
    @staticmethod
    def create_order(
        db: Session,
        order_data: OrderCreate,
    ):
        try:
        
            customer = (
                db.query(Customer)
                .filter(
                    Customer.id == order_data.customer_id
                )
                .first()
            )
    
            if not customer:
                raise NotFoundException(
                    "Customer not found"
                )
    
            total_amount = 0
    
            order = Order(
                customer_id=order_data.customer_id,
                total_amount=0,
            )
    
            db.add(order)
            db.flush()
    
            for item in order_data.items:
            
                product = (
                    db.query(Product)
                    .filter(
                        Product.id == item.product_id
                    )
                    .first()
                )
    
                if not product:
                    raise NotFoundException(
                        f"Product {item.product_id} not found"
                    )
    
                if (
                    product.stock_quantity
                    < item.quantity
                ):
                    raise BadRequestException(
                        f"Insufficient stock for {product.name}"
                    )
    
                line_total = (
                    product.price
                    * item.quantity
                )
    
                total_amount += line_total
    
                product.stock_quantity -= (
                    item.quantity
                )
    
                order_item = OrderItem(
                    order_id=order.id,
                    product_id=product.id,
                    quantity=item.quantity,
                    unit_price=product.price,
                )
    
                db.add(order_item)
    
            order.total_amount = total_amount
    
            db.commit()
            db.refresh(order)
    
            return order
    
        except Exception:
            db.rollback()
            raise

    @staticmethod
    def get_all_orders(db: Session):
        return db.query(Order).all()

    @staticmethod
    def get_order_by_id(
        db: Session,
        order_id: int,
    ):
        return (
            db.query(Order)
            .filter(Order.id == order_id)
            .first()
        )