import { useEffect, useState } from "react";

import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../api/customerApi";

import CustomerForm from "../components/CustomerForm";
import CustomerTable from "../components/CustomerTable";

const CustomersPage = () => {
  const [customers, setCustomers] =
    useState([]);

  const [editingCustomer, setEditingCustomer] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] = useState("");

  const loadCustomers = async () => {
    try {
      setLoading(true);

      const data =
        await getCustomers();

      setCustomers(data);

      setError("");
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed to load customers"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleCreate = async (
    customerData
  ) => {
    try {
      await createCustomer(customerData);

      await loadCustomers();
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed to create customer"
      );
    }
  };

  const handleUpdate = async (
    customerId,
    customerData
  ) => {
    try {
      await updateCustomer(
        customerId,
        customerData
      );

      setEditingCustomer(null);

      await loadCustomers();
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed to update customer"
      );
    }
  };

  const handleDelete = async (
    customerId
  ) => {
    const confirmed =
      window.confirm(
        "Delete this customer?"
      );

    if (!confirmed) return;

    try {
      await deleteCustomer(customerId);

      await loadCustomers();
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          "Failed to delete customer"
      );
    }
  };

  return (
    <div className="products-page">
      <CustomerForm
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        editingCustomer={
          editingCustomer
        }
        onCancelEdit={() =>
          setEditingCustomer(null)
        }
      />

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card">
          Loading customers...
        </div>
      ) : (
        <CustomerTable
          customers={customers}
          onEdit={
            setEditingCustomer
          }
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default CustomersPage;