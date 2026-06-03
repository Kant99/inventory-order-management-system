import { useEffect, useState } from "react";

const initialState = {
  name: "",
  email: "",
  phone: "",
};

const CustomerForm = ({
  onCreate,
  onUpdate,
  editingCustomer,
  onCancelEdit,
}) => {
  const [formData, setFormData] =
    useState(initialState);

  useEffect(() => {
    if (editingCustomer) {
      setFormData({
        name: editingCustomer.name,
        email: editingCustomer.email,
        phone: editingCustomer.phone || "",
      });
    } else {
      setFormData(initialState);
    }
  }, [editingCustomer]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (editingCustomer) {
      await onUpdate(
        editingCustomer.id,
        formData
      );
    } else {
      await onCreate(formData);
    }
  };

  return (
    <div className="card">
      <h3>
        {editingCustomer
          ? "Edit Customer"
          : "Create Customer"}
      </h3>

      <form
        className="product-form"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="name"
          placeholder="Customer Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
          >
            {editingCustomer
              ? "Update Customer"
              : "Create Customer"}
          </button>

          {editingCustomer && (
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

export default CustomerForm;
