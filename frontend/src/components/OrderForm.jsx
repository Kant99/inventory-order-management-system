import { useState } from "react";

const OrderForm = ({
  customers,
  products,
  onCreate,
}) => {
  const [customerId, setCustomerId] =
    useState("");

  const [items, setItems] = useState([
    {
      product_id: "",
      quantity: 1,
    },
  ]);

  const handleItemChange = (
    index,
    field,
    value
  ) => {
    const updatedItems = [...items];

    updatedItems[index][field] = value;

    setItems(updatedItems);
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        product_id: "",
        quantity: 1,
      },
    ]);
  };

  const removeItem = (index) => {
    const updatedItems = [...items];

    updatedItems.splice(index, 1);

    setItems(updatedItems);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await onCreate({
      customer_id: Number(customerId),
      items: items.map((item) => ({
        product_id: Number(
          item.product_id
        ),
        quantity: Number(
          item.quantity
        ),
      })),
    });

    setCustomerId("");

    setItems([
      {
        product_id: "",
        quantity: 1,
      },
    ]);
  };

  return (
    <div className="card">
      <h3>Create Order</h3>

      <form
        className="product-form"
        onSubmit={handleSubmit}
      >
        <select
          value={customerId}
          onChange={(e) =>
            setCustomerId(e.target.value)
          }
          required
        >
          <option value="">
            Select Customer
          </option>

          {customers.map((customer) => (
            <option
              key={customer.id}
              value={customer.id}
            >
              {customer.name}
            </option>
          ))}
        </select>

        {items.map((item, index) => (
          <div
            key={index}
            className="order-item-row"
          >
            <select
              value={item.product_id}
              onChange={(e) =>
                handleItemChange(
                  index,
                  "product_id",
                  e.target.value
                )
              }
              required
            >
              <option value="">
                Select Product
              </option>

              {products.map((product) => (
                <option
                  key={product.id}
                  value={product.id}
                >
                  {product.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                handleItemChange(
                  index,
                  "quantity",
                  e.target.value
                )
              }
            />

            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                removeItem(index)
              }
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          className="btn-secondary"
          onClick={addItem}
        >
          Add Product
        </button>

        <button
          type="submit"
          className="btn-primary"
        >
          Create Order
        </button>
      </form>
    </div>
  );
};

export default OrderForm;