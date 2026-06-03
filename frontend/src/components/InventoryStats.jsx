const InventoryStats = ({ inventory }) => {
    const totalProducts = inventory.length;
  
    const totalStock = inventory.reduce(
      (sum, item) => sum + item.stock_quantity,
      0
    );
  
    const lowStockCount = inventory.filter(
      (item) => item.stock_quantity < 10
    ).length;
  
    return (
      <div className="stats-grid">
        <div className="stats-card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>
  
        <div className="stats-card">
          <h3>Total Stock</h3>
          <p>{totalStock}</p>
        </div>
  
        <div className="stats-card warning">
          <h3>Low Stock Items</h3>
          <p>{lowStockCount}</p>
        </div>
      </div>
    );
  };
  
  export default InventoryStats;