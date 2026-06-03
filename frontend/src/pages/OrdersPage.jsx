import { useEffect, useState } from "react";

import {
  getOrders,
  createOrder,
} from "../api/orderApi";

import { getCustomers } from "../api/customerApi";
import { getProducts } from "../api/productApi";
import OrderForm from "../components/OrderForm";
import OrderTable from "../components/OrderTable";

const OrdersPage = () => {
  const [orders, setOrders] =
    useState([]);

  const [customers, setCustomers] =
    useState([]);

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const loadData = async () => {
    try {
      setLoading(true);

      const [
        orderData,
        customerData,
        productData,
      ] = await Promise.all([
        getOrders(),
        getCustomers(),
        getProducts(),
      ]);

      setOrders(orderData);
      setCustomers(customerData);
      setProducts(productData);

      setError("");
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed loading orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (
    orderData
  ) => {
    try {
      await createOrder(orderData);

      await loadData();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Failed"
      );
    }
  };

  return (
    <div className="products-page">
      <OrderForm
        customers={customers}
        products={products}
        onCreate={handleCreate}
      />

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card">
          Loading orders...
        </div>
      ) : (
        <OrderTable
          orders={orders}
        />
      )}
    </div>
  );
};

export default OrdersPage;