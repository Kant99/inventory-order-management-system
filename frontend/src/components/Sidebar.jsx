import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>IMS</h2>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/products">Products</NavLink>

        <NavLink to="/customers">Customers</NavLink>

        <NavLink to="/orders">Orders</NavLink>

        <NavLink to="/inventory">Inventory</NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;