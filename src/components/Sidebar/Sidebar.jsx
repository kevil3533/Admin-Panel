import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaCog,
  FaBars,
  FaUserShield,
} from "react-icons/fa";

import "./Sidebar.css";
import "./theme.css";

const Sidebar = ({ collapsed, setCollapsed, theme, setTheme }) => {
  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* Toggle Menu */}
      <div className="toggle-item" onClick={() => setCollapsed(!collapsed)}>
        <FaBars className="icon" />
        {!collapsed && <span>Menu</span>}
      </div>

      {/* Admin */}
      <div className="admin-item">
        <FaUserShield className="icon" />
        {!collapsed && <span>Admin Panel</span>}
      </div>

      {/* Navigation */}
      <ul className="sidebar-menu">
        <li>
          <NavLink to="/dashboard" end>
            <FaTachometerAlt className="icon" />
            {!collapsed && <span>Dashboard</span>}
          </NavLink>
        </li>

        <li>
          <NavLink to="/products">
            <FaBoxOpen className="icon" />
            {!collapsed && <span>Products</span>}
          </NavLink>
        </li>

        <li>
          <NavLink to="/orders">
            <FaShoppingCart className="icon" />
            {!collapsed && <span>Orders</span>}
          </NavLink>
        </li>

        <li>
          <NavLink to="/users">
            <FaUsers className="icon" />
            {!collapsed && <span>Users</span>}
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings">
            <FaCog className="icon" />
            {!collapsed && <span>Settings</span>}
          </NavLink>
        </li>
      </ul>

      
    </div>
  );
};

export default Sidebar;
