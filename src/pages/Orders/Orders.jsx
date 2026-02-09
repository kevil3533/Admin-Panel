import React, { useState, useMemo } from "react";
import "./Orders.css";

import {
  FaSearch,
  FaFilter,
  FaEye,
  FaFileInvoiceDollar,
  FaCheckCircle,
  FaShippingFast,
  FaTimesCircle,
  FaClock,
  FaChevronLeft,
  FaChevronRight,
  FaTimes, // Icon for closing modal
} from "react-icons/fa";

/* ===================== EXTENDED MOCK DATA ===================== */
// Added more data to demonstrate pagination
const initialOrderStats = [
  { label: "Total Orders", value: "12", icon: <FaCheckCircle />, color: "blue" },
  { label: "Pending", value: "4", icon: <FaClock />, color: "orange" },
  { label: "Delivered", value: "6", icon: <FaShippingFast />, color: "green" },
  { label: "Cancelled", value: "2", icon: <FaTimesCircle />, color: "red" },
];

const rawOrders = [
  { id: "#ORD-7782", customer: "Arjun Mehta", date: "2025-02-14", amount: "₹4,200", payment: "UPI", status: "Delivered", img: "https://i.pravatar.cc/150?u=1" },
  { id: "#ORD-7783", customer: "Priya Sharma", date: "2025-02-14", amount: "₹1,500", payment: "Credit Card", status: "Pending", img: "https://i.pravatar.cc/150?u=2" },
  { id: "#ORD-7784", customer: "Rohan Das", date: "2025-02-13", amount: "₹8,900", payment: "Net Banking", status: "Processing", img: "https://i.pravatar.cc/150?u=3" },
  { id: "#ORD-7785", customer: "Sneha Kapoor", date: "2025-02-13", amount: "₹650", payment: "COD", status: "Cancelled", img: "https://i.pravatar.cc/150?u=4" },
  { id: "#ORD-7786", customer: "Vikram Singh", date: "2025-02-12", amount: "₹12,400", payment: "Credit Card", status: "Delivered", img: "https://i.pravatar.cc/150?u=5" },
  { id: "#ORD-7787", customer: "Anjali Gupta", date: "2025-02-12", amount: "₹2,100", payment: "UPI", status: "Shipped", img: "https://i.pravatar.cc/150?u=6" },
  { id: "#ORD-7788", customer: "Amit Roy", date: "2025-02-11", amount: "₹3,200", payment: "Net Banking", status: "Pending", img: "https://i.pravatar.cc/150?u=7" },
  { id: "#ORD-7789", customer: "Neha Sen", date: "2025-02-10", amount: "₹9,000", payment: "UPI", status: "Delivered", img: "https://i.pravatar.cc/150?u=8" },
  { id: "#ORD-7790", customer: "Karan Johar", date: "2025-02-09", amount: "₹150", payment: "COD", status: "Cancelled", img: "https://i.pravatar.cc/150?u=9" },
  { id: "#ORD-7791", customer: "Simran Kaur", date: "2025-02-08", amount: "₹5,600", payment: "Credit Card", status: "Delivered", img: "https://i.pravatar.cc/150?u=10" },
  { id: "#ORD-7792", customer: "Raj Malhotra", date: "2025-02-08", amount: "₹1,200", payment: "UPI", status: "Pending", img: "https://i.pravatar.cc/150?u=11" },
  { id: "#ORD-7793", customer: "Tina Datta", date: "2025-02-07", amount: "₹780", payment: "COD", status: "Delivered", img: "https://i.pravatar.cc/150?u=12" },
];

const ITEMS_PER_PAGE = 5;

const Orders = () => {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("desc"); // 'desc' (newest) or 'asc' (oldest)
  const [currentPage, setCurrentPage] = useState(1);
  
  // Modal State
  const [selectedOrder, setSelectedOrder] = useState(null);

  // --- LOGIC: FILTER & SORT ---
  const filteredData = useMemo(() => {
    let data = rawOrders;

    // 1. Filter by Tab
    if (activeTab !== "All") {
      if (activeTab === "Pending") {
        data = data.filter(item => ["Pending", "Processing"].includes(item.status));
      } else {
        data = data.filter((item) => item.status === activeTab);
      }
    }

    // 2. Filter by Search (ID or Customer Name)
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      data = data.filter(
        (item) =>
          item.id.toLowerCase().includes(lowerQuery) ||
          item.customer.toLowerCase().includes(lowerQuery)
      );
    }

    // 3. Sort by Date
    return data.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });
  }, [activeTab, searchQuery, sortOrder]);

  // --- LOGIC: PAGINATION ---
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentOrders = filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // --- HANDLERS ---
  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset to page 1 on filter change
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const toggleSort = () => {
    setSortOrder(prev => prev === "desc" ? "asc" : "desc");
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleDownloadInvoice = (id) => {
    // Simulating a download
    const confirmed = window.confirm(`Download invoice for Order ${id}?`);
    if(confirmed) alert("Invoice downloaded successfully!");
  };

  return (
    <div className="orders-page">
      {/* HEADER */}
      <h1 className="page-title">Orders</h1>
      <p className="page-subtitle">Manage and track all customer orders here.</p>

      {/* STATS STRIP */}
      <div className="orders-stats">
        {initialOrderStats.map((stat, index) => (
          <div className={`stat-card ${stat.color}`} key={index}>
            <div className="stat-content">
              <h4>{stat.label}</h4>
              <p>{stat.value}</p>
            </div>
            <div className="stat-icon">{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* MAIN CONTAINER */}
      <div className="orders-container">
        {/* TOOLBAR */}
        <div className="orders-toolbar">
          <div className="tabs">
            {["All", "Pending", "Delivered", "Cancelled"].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                onClick={() => handleTabClick(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="actions">
            <div className="search-box">
              <FaSearch />
              <input 
                type="text" 
                placeholder="Search order ID or customer..." 
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
            <button className="filter-btn" onClick={toggleSort}>
              <FaFilter /> {sortOrder === "desc" ? "Newest First" : "Oldest First"}
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-responsive">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">{order.id}</td>
                    <td>
                      <div className="user-cell">
                        <img src={order.img} alt="User" />
                        <span>{order.customer}</span>
                      </div>
                    </td>
                    <td>{order.date}</td>
                    <td className="amount">{order.amount}</td>
                    <td>{order.payment}</td>
                    <td>
                      <span className={`badge ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="icon-btn" 
                          title="View Details"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <FaEye />
                        </button>
                        <button 
                          className="icon-btn" 
                          title="Invoice"
                          onClick={() => handleDownloadInvoice(order.id)}
                        >
                          <FaFileInvoiceDollar />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-data">
                    No orders found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {filteredData.length > 0 && (
          <div className="pagination">
            <span className="page-info">
              Showing {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredData.length)} of {filteredData.length}
            </span>
            <div className="page-controls">
              <button 
                disabled={currentPage === 1} 
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <FaChevronLeft />
              </button>
              
              {/* Dynamic Page Numbers */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  className={currentPage === page ? "active" : ""}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              ))}

              <button 
                disabled={currentPage === totalPages} 
                onClick={() => handlePageChange(currentPage + 1)}
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* --- MODAL (POPUP) --- */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Order Details</h2>
              <button className="close-btn" onClick={() => setSelectedOrder(null)}>
                <FaTimes />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="detail-row">
                <span>Order ID:</span>
                <strong>{selectedOrder.id}</strong>
              </div>
              <div className="detail-row">
                <span>Customer:</span>
                <strong>{selectedOrder.customer}</strong>
              </div>
              <div className="detail-row">
                <span>Date:</span>
                <strong>{selectedOrder.date}</strong>
              </div>
              <div className="detail-row">
                <span>Total Amount:</span>
                <strong className="amount-highlight">{selectedOrder.amount}</strong>
              </div>
              <div className="detail-row">
                <span>Payment Method:</span>
                <strong>{selectedOrder.payment}</strong>
              </div>
              <div className="detail-row">
                <span>Status:</span>
                <span className={`badge ${selectedOrder.status.toLowerCase()}`}>
                  {selectedOrder.status}
                </span>
              </div>
            </div>

            <div className="modal-footer">
               <button className="secondary-btn" onClick={() => setSelectedOrder(null)}>Close</button>
               <button className="primary-btn" onClick={() => handleDownloadInvoice(selectedOrder.id)}>Download Invoice</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;