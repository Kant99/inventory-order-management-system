const OrderTable = ({ orders }) => {
    return (
      <div className="card">
        <h3>Orders</h3>
  
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer ID</th>
              <th>Total Amount</th>
              <th>Items</th>
              <th>Created</th>
            </tr>
          </thead>
  
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
  
                <td>
                  {order.customer_id}
                </td>
  
                <td>
                  ₹{order.total_amount}
                </td>
  
                <td>
                  {order.order_items.length}
                </td>
  
                <td>
                  {new Date(
                    order.created_at
                  ).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
  
        <div className="order-details">
          {orders.map((order) => (
            <div
              key={order.id}
              className="order-card"
            >
              <h4>
                Order #{order.id}
              </h4>
  
              {order.order_items.map(
                (item) => (
                  <div
                    key={item.id}
                  >
                    Product ID:
                    {" "}
                    {item.product_id}
                    {" | "}
                    Qty:
                    {" "}
                    {item.quantity}
                    {" | "}
                    Price:
                    {" "}
                    ₹
                    {item.unit_price}
                  </div>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default OrderTable;