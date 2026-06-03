const InventoryTable = ({ inventory }) => {
    return (
      <div className="card">
        <h3>Inventory</h3>
  
        <table className="table">
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Name</th>
              <th>SKU</th>
              <th>Stock Quantity</th>
              <th>Status</th>
            </tr>
          </thead>
  
          <tbody>
            {inventory.map((item) => (
              <tr key={item.product_id}>
                <td>{item.product_id}</td>
  
                <td>{item.product_name}</td>
  
                <td>{item.sku}</td>
  
                <td>{item.stock_quantity}</td>
  
                <td>
                  {item.stock_quantity < 10 ? (
                    <span className="badge-danger">
                      Low Stock
                    </span>
                  ) : (
                    <span className="badge-success">
                      Healthy
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };
  
  export default InventoryTable;