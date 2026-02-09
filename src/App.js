import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Components
import Sidebar from "./components/Sidebar/Sidebar";

// Pages
import Dashboard from "./pages/Dashboard/Dashboard";
import Products from "./pages/Products/Products";
import Orders from "./pages/Orders/Orders";
import Users from "./pages/Users/Users";
import Settings from "./pages/Settings/Settings"; // <--- Import Settings

import "./App.css";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState("dark"); // Options: 'light' | 'dark'

  return (
    <div className={`app ${theme}`}>
      {/* Sidebar Navigation */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Content Area */}
      <div
        className="main-content"
        style={{ marginLeft: collapsed ? "84px" : "260px" }}
      >
        <Routes>
          {/* Default Redirect: Go to Dashboard on load */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Page Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/users" element={<Users />} />
          <Route path="/settings" element={<Settings />} /> {/* <--- Connected here */}

          {/* Fallback for 404s */}
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;