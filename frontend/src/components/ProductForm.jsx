import { useEffect, useState } from "react";

const initialState = {
  name: "",
  sku: "",
  description: "",
  price: "",
  stock_quantity: "",
};

const ProductForm = ({
  onCreate,
  onUpdate,
  editingProduct,
  onCancelEdit,
}) => {
  const [formData, setFormData] =
    useState(initialState);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        sku: editingProduct.sku,
        description:
          editingProduct.description || "",
        price: editingProduct.price,
        stock_quantity:
          editingProduct.stock_quantity,
      });
    } else {
      setFormData(initialState);
    }
  }, [editingProduct]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...formData,
      price: Number(formData.price),
      stock_quantity: Number(
        formData.stock_quantity
      ),
    };

    if (editingProduct) {
      await onUpdate(
        editingProduct.id,
        payload
      );
    } else {
      await onCreate(payload);
    }
  };

  return (
    <div className="card">
      <h3>
        {editingProduct
          ? "Edit Product"
          : "Create Product"}
      </h3>

      <form
        onSubmit={handleSubmit}
        className="product-form"
      >
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="sku"
          placeholder="SKU"
          value={formData.sku}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          rows="3"
          value={formData.description}
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.01"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="stock_quantity"
          placeholder="Stock Quantity"
          value={formData.stock_quantity}
          onChange={handleChange}
          required
        />

        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
          >
            {editingProduct
              ? "Update Product"
              : "Create Product"}
          </button>

          {editingProduct && (
            <button
              type="button"
              className="btn-secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ProductForm;