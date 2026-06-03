const CustomerTable = ({
    customers,
    onEdit,
    onDelete,
  }) => {
    return (
      <div className="card">
        <h3>Customers</h3>
  
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
  
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>
                  {customer.phone || "-"}
                </td>
                <td>
                  {new Date(
                    customer.created_at
                  ).toLocaleDateString()}
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-edit"
                      onClick={() =>
                        onEdit(customer)
                      }
                    >
                      Edit
                    </button>
  
                    <button
                      className="btn-danger"
                      onClick={() =>
                        onDelete(customer.id)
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
  
  export default CustomerTable;