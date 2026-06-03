const ProductTable = ({
  products,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="card">
      <h3>Products</h3>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>SKU</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.sku}</td>
              <td>₹{product.price}</td>
              <td>
                {product.stock_quantity}
              </td>
              <td>
                {new Date(
                  product.created_at
                ).toLocaleDateString()}
              </td>

              <td>
                <div className="action-buttons">
                  <button
                    className="btn-edit"
                    onClick={() =>
                      onEdit(product)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn-danger"
                    onClick={() =>
                      onDelete(product.id)
                    }
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;