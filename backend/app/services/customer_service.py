from sqlalchemy.orm import Session
from app.core.exceptions import (
    NotFoundException,
    BadRequestException,
)
from app.models.customer import Customer
from app.schemas.customer import (
    CustomerCreate,
    CustomerUpdate,
)


class CustomerService:

    @staticmethod
    def get_all_customers(db: Session):
        return db.query(Customer).all()

    @staticmethod
    def get_customer_by_id(db: Session, customer_id: int):
        return (
            db.query(Customer)
            .filter(Customer.id == customer_id)
            .first()
        )

    @staticmethod
    def create_customer(
        db: Session,
        customer_data: CustomerCreate,
    ):
        existing_customer = (
            db.query(Customer)
            .filter(Customer.email == customer_data.email)
            .first()
        )

        if existing_customer:
            raise ValueError("Customer email already exists")

        customer = Customer(**customer_data.model_dump())

        db.add(customer)
        db.commit()
        db.refresh(customer)

        return customer

    @staticmethod
    def update_customer(
        db: Session,
        customer_id: int,
        customer_data: CustomerUpdate,
    ):
        customer = (
            db.query(Customer)
            .filter(Customer.id == customer_id)
            .first()
        )

        if not customer:
            raise NotFoundException(
            "Customer not found"
        )

        update_data = customer_data.model_dump(exclude_unset=True)

        if "email" in update_data:
            existing_customer = (
                db.query(Customer)
                .filter(
                    Customer.email == update_data["email"],
                    Customer.id != customer_id,
                )
                .first()
            )

            if existing_customer:
                raise BadRequestException(
                "Customer email already exists"
            )

        for key, value in update_data.items():
            setattr(customer, key, value)

        db.commit()
        db.refresh(customer)

        return customer

    @staticmethod
    def delete_customer(db: Session, customer_id: int):
        customer = (
            db.query(Customer)
            .filter(Customer.id == customer_id)
            .first()
        )

        if not customer:
            raise NotFoundException(
                "Customer not found"
            )

        db.delete(customer)
        db.commit()

        return True