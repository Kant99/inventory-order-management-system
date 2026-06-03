import { useEffect, useState } from "react";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/productApi";

import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);

      const data = await getProducts();

      setProducts(data);

      setError("");
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed to load products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreate = async (
    productData
  ) => {
    try {
      await createProduct(productData);

      await loadProducts();
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed to create product"
      );
    }
  };

  const handleUpdate = async (
    productId,
    productData
  ) => {
    try {
      await updateProduct(
        productId,
        productData
      );

      setEditingProduct(null);

      await loadProducts();
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed to update product"
      );
    }
  };

  const handleDelete = async (
    productId
  ) => {
    const confirmed =
      window.confirm(
        "Delete this product?"
      );

    if (!confirmed) return;

    try {
      await deleteProduct(productId);

      await loadProducts();
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed to delete product"
      );
    }
  };

  return (
    <div className="products-page">
      <ProductForm
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        editingProduct={editingProduct}
        onCancelEdit={() =>
          setEditingProduct(null)
        }
      />

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card">
          Loading products...
        </div>
      ) : (
        <ProductTable
          products={products}
          onEdit={setEditingProduct}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default ProductsPage;