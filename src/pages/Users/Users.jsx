import React, { useState, useMemo } from "react";
import "./Users.css";

import {
  FaSearch,
  FaFilter,
  FaUserPlus,
  FaTrash,
  FaEdit,
  FaUserShield,
  FaUserCheck,
  FaUserTimes,
  FaEllipsisH,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
} from "react-icons/fa";

/* ===================== MOCK DATA ===================== */
const initialStats = [
  { label: "Total Users", value: "8,245", icon: <FaUserPlus />, color: "purple" },
  { label: "Active Users", value: "7,800", icon: <FaUserCheck />, color: "green" },
  { label: "Inactive", value: "445", icon: <FaUserTimes />, color: "red" },
];

const initialUsers = [
  { id: 1, name: "Rahul Verma", email: "rahul.v@gmail.com", role: "Admin", status: "Active", date: "2024-01-15", img: "https://i.pravatar.cc/150?u=10" },
  { id: 2, name: "Priya Das", email: "priya.das@yahoo.com", role: "Editor", status: "Active", date: "2024-02-10", img: "https://i.pravatar.cc/150?u=20" },
  { id: 3, name: "Amit Kumar", email: "amit.k@outlook.com", role: "Subscriber", status: "Inactive", date: "2024-03-05", img: "https://i.pravatar.cc/150?u=30" },
  { id: 4, name: "Sneha Roy", email: "sneha.roy@gmail.com", role: "Subscriber", status: "Active", date: "2024-03-12", img: "https://i.pravatar.cc/150?u=40" },
  { id: 5, name: "Vikram Singh", email: "vikram.s@tech.com", role: "Admin", status: "Active", date: "2023-11-20", img: "https://i.pravatar.cc/150?u=50" },
  { id: 6, name: "Anjali Mehta", email: "anjali.m@gmail.com", role: "Editor", status: "Pending", date: "2024-04-01", img: "https://i.pravatar.cc/150?u=60" },
  { id: 7, name: "Rohan Gupta", email: "rohan.g@gmail.com", role: "Subscriber", status: "Banned", date: "2023-12-05", img: "https://i.pravatar.cc/150?u=70" },
];

const ITEMS_PER_PAGE = 5;

const Users = () => {
  // --- STATE ---
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All"); // All | Admin | Subscriber
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State for Adding User
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "Subscriber" });

  // --- LOGIC: FILTERING ---
  const filteredUsers = useMemo(() => {
    let data = users;

    // 1. Search
    if (searchTerm) {
      data = data.filter(
        (u) =>
          u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Filter by Role
    if (roleFilter !== "All") {
      data = data.filter((u) => u.role === roleFilter);
    }

    return data;
  }, [users, searchTerm, roleFilter]);

  // --- LOGIC: PAGINATION ---
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentUsers = filteredUsers.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // --- HANDLERS ---
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return alert("Please fill details");

    const userObj = {
      id: Date.now(), // Random ID
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: "Active",
      date: new Date().toISOString().split("T")[0],
      img: `https://i.pravatar.cc/150?u=${Math.floor(Math.random() * 100)}`,
    };

    setUsers([userObj, ...users]); // Add to top
    setIsModalOpen(false);
    setNewUser({ name: "", email: "", role: "Subscriber" }); // Reset form
  };

  return (
    <div className="users-page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">Manage access, roles, and user profiles.</p>
        </div>
        <button className="add-btn" onClick={() => setIsModalOpen(true)}>
          <FaUserPlus /> Add User
        </button>
      </div>

      {/* STATS STRIP */}
      <div className="users-stats">
        {initialStats.map((stat, index) => (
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
      <div className="users-container">
        {/* TOOLBAR */}
        <div className="users-toolbar">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filters">
            <span className="filter-label">Role:</span>
            <select
              className="role-select"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Editor">Editor</option>
              <option value="Subscriber">Subscriber</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-responsive">
          <table className="users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.length > 0 ? (
                currentUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="user-info">
                        <img src={user.img} alt={user.name} />
                        <div>
                          <strong>{user.name}</strong>
                          <span>{user.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`role-badge ${user.role.toLowerCase()}`}>
                        {user.role === "Admin" && <FaUserShield className="role-icon" />}
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className={`status-dot ${user.status.toLowerCase()}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>{user.date}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="edit-btn" title="Edit">
                          <FaEdit />
                        </button>
                        <button
                          className="delete-btn"
                          title="Delete"
                          onClick={() => handleDelete(user.id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {filteredUsers.length > 0 && (
          <div className="pagination">
            <span className="page-info">
              Showing {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredUsers.length)} of {filteredUsers.length}
            </span>
            <div className="page-controls">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                <FaChevronLeft />
              </button>
              <button className="active">{currentPage}</button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* --- ADD USER MODAL --- */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New User</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleAddUser}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Ex: John Doe"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="Ex: john@example.com"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  >
                    <option value="Subscriber">Subscriber</option>
                    <option value="Editor">Editor</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="secondary-btn" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;