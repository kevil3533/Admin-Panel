import React from "react";
import "./Dashboard.css";

import {
  FaRupeeSign,
  FaShoppingCart,
  FaUsers,
  FaBoxOpen,
  FaExclamationTriangle,
} from "react-icons/fa";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

/* ===================== DATA ===================== */

const salesData = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 3000 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 4500 },
  { month: "May", sales: 6000 },
  { month: "Jun", sales: 7000 },
];

const orderStatusData = [
  { name: "Delivered", value: 65 },
  { name: "Pending", value: 25 },
  { name: "Cancelled", value: 10 },
];

const COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

const quickStats = [
  { label: "Today Orders", value: 28 },
  { label: "Today Revenue", value: "₹9,200" },
  { label: "Pending Orders", value: 18 },
  { label: "Low Stock Items", value: 6 },
];

const recentOrders = [
  { id: "#ORD201", customer: "Rahul", amount: "₹2,500", status: "Delivered" },
  { id: "#ORD202", customer: "Anjali", amount: "₹1,200", status: "Pending" },
  { id: "#ORD203", customer: "Amit", amount: "₹3,800", status: "Cancelled" },
  { id: "#ORD204", customer: "Neha", amount: "₹950", status: "Delivered" },
];

const topProducts = [
  { name: "Wireless Earbuds", sold: 120 },
  { name: "Smart Watch", sold: 98 },
  { name: "Bluetooth Speaker", sold: 85 },
  { name: "Gaming Mouse", sold: 76 },
];

const lowStock = [
  { name: "USB Cable", qty: 5 },
  { name: "Phone Case", qty: 3 },
  { name: "Power Bank", qty: 2 },
];

const activityFeed = [
  "New order placed (#ORD210)",
  "User Ankit registered",
  "Product ‘Smart Watch’ updated",
  "Order #ORD198 marked Delivered",
];

/* ===================== COMPONENT ===================== */

const Dashboard = () => {
  return (
    <div className="dashboard">
      {/* HEADER */}
      <h1 className="dashboard-title">Dashboard</h1>
      <p className="dashboard-subtitle">
        Overview of store performance & real-time activity
      </p>

      {/* KPI STRIP */}
      <div className="kpi-strip">
        {quickStats.map((item, index) => (
          <div className="kpi-box" key={index}>
            <h4>{item.label}</h4>
            <p>{item.value}</p>
          </div>
        ))}
      </div>

      {/* MAIN CARDS */}
      <div className="dashboard-cards">
        <div className="card">
          <div className="card-icon revenue">
            <FaRupeeSign />
          </div>
          <div className="card-info">
            <h3>Total Revenue</h3>
            <p>₹1,25,000</p>
          </div>
        </div>

        <div className="card">
          <div className="card-icon orders">
            <FaShoppingCart />
          </div>
          <div className="card-info">
            <h3>Total Orders</h3>
            <p>320</p>
          </div>
        </div>

        <div className="card">
          <div className="card-icon users">
            <FaUsers />
          </div>
          <div className="card-info">
            <h3>Total Users</h3>
            <p>150</p>
          </div>
        </div>

        <div className="card">
          <div className="card-icon products">
            <FaBoxOpen />
          </div>
          <div className="card-info">
            <h3>Total Products</h3>
            <p>80</p>
          </div>
        </div>
      </div>

      {/* CHARTS */}
      <div className="charts-grid">
        <div className="chart-container">
          <h2>Monthly Sales</h2>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h2>Order Status</h2>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={orderStatusData}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                label
              >
                {orderStatusData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="dashboard-bottom">
        {/* LEFT */}
        <div className="left-panels">
          <div className="panel">
            <h2>Recent Orders</h2>
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <tr key={index}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.amount}</td>
                    <td className={`status ${order.status.toLowerCase()}`}>
                      {order.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="panel summary-panel">
            <h2>Order Summary</h2>
            <div className="summary-grid">
              <div>
                <span>Delivered</span>
                <strong>210</strong>
              </div>
              <div>
                <span>Pending</span>
                <strong>80</strong>
              </div>
              <div>
                <span>Cancelled</span>
                <strong>30</strong>
              </div>
              <div>
                <span>Today</span>
                <strong>28</strong>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="side-panels">
          <div className="panel">
            <h2>Top Products</h2>
            <ul className="product-list">
              {topProducts.map((product, index) => (
                <li key={index}>
                  <span>{product.name}</span>
                  <strong>{product.sold}</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel alert">
            <h2>
              <FaExclamationTriangle /> Low Stock
            </h2>
            <ul className="product-list">
              {lowStock.map((item, index) => (
                <li key={index}>
                  <span>{item.name}</span>
                  <strong>{item.qty}</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <h2>Activity</h2>
            <ul className="activity-list">
              {activityFeed.map((activity, index) => (
                <li key={index}>{activity}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
