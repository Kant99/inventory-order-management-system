from sqlalchemy.orm import Session
from app.core.exceptions import (
    NotFoundException,
    BadRequestException,
)
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate


class ProductService:

    @staticmethod
    def get_all_products(db: Session):
        return db.query(Product).all()

    @staticmethod
    def get_product_by_id(db: Session, product_id: int):
        return (
            db.query(Product)
            .filter(Product.id == product_id)
            .first()
        )

    @staticmethod
    def create_product(
        db: Session,
        product_data: ProductCreate
    ):
        existing_product = (
            db.query(Product)
            .filter(Product.sku == product_data.sku)
            .first()
        )

        if existing_product:
            raise BadRequestException(
                "Product SKU already exists"
            )

        product = Product(
            **product_data.model_dump()
        )

        db.add(product)
        db.commit()
        db.refresh(product)

        return product

    @staticmethod
    def update_product(
        db: Session,
        product_id: int,
        product_data: ProductUpdate,
    ):
        product = (
            db.query(Product)
            .filter(Product.id == product_id)
            .first()
        )

        if not product:
            raise NotFoundException(
             "Product not found"
            )

        update_data = product_data.model_dump(
            exclude_unset=True
        )

        if "sku" in update_data:
            existing_product = (
                db.query(Product)
                .filter(
                    Product.sku == update_data["sku"],
                    Product.id != product_id,
                )
                .first()
            )

            if existing_product:
                raise ValueError(
                    "Product SKU already exists"
                )

        for key, value in update_data.items():
            setattr(product, key, value)

        db.commit()
        db.refresh(product)

        return product

    @staticmethod
    def delete_product(
        db: Session,
        product_id: int,
    ):
        product = (
            db.query(Product)
            .filter(Product.id == product_id)
            .first()
        )

        if not product:
            return False

        db.delete(product)
        db.commit()

        return True