import React, { useState, useMemo } from "react";
import "./Products.css";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaBoxOpen,
  FaExclamationCircle,
  FaTimesCircle,
  FaRupeeSign,
  FaArrowRight,
  FaImage
} from "react-icons/fa";

// Initial Mock Data with Indian Pricing
const initialProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Smartphone",
    price: 134900,
    stock: 24,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "MacBook Air M2",
    category: "Laptop",
    price: 114900,
    stock: 5,
    status: "Low Stock",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "AirPods Pro Gen 2",
    category: "Audio",
    price: 24900,
    stock: 0,
    status: "Out of Stock",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Samsung Galaxy S24",
    category: "Smartphone",
    price: 79999,
    stock: 12,
    status: "In Stock",
    image: "https://images.unsplash.com/photo-1610945265078-d86fbc14accf?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: 29990,
    stock: 8,
    status: "Low Stock",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
  },
];

const Products = () => {
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [showDrawer, setShowDrawer] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const categories = ["All", "Smartphone", "Laptop", "Audio", "Wearables"];

  // --- Dynamic Stat Calculations ---
  // 1. Total Value of Inventory
  const totalValue = products.reduce((acc, item) => acc + item.price * item.stock, 0);
  
  // 2. Count of items with stock < 10 but > 0
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock < 10).length;
  
  // 3. Count of items with stock === 0
  const outOfStockCount = products.filter((p) => p.stock === 0).length;

  // --- Filter Logic ---
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === "All" || p.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, filterCategory]);

  // --- Handlers ---
  const handleOpenDrawer = (product = null) => {
    if (product) {
      setCurrentProduct({ ...product });
    } else {
      setCurrentProduct({
        id: null,
        name: "",
        category: "Smartphone",
        price: "",
        stock: "",
        image: "",
      });
    }
    setShowDrawer(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const stockNum = parseInt(currentProduct.stock) || 0;
    
    // Auto-calculate status based on stock number
    let status = "In Stock";
    if (stockNum === 0) status = "Out of Stock";
    else if (stockNum < 10) status = "Low Stock";

    const updatedData = {
      ...currentProduct,
      price: parseInt(currentProduct.price) || 0,
      stock: stockNum,
      status: status,
    };

    if (currentProduct.id) {
      // Update existing
      setProducts(products.map((p) => (p.id === currentProduct.id ? updatedData : p)));
    } else {
      // Create new
      setProducts([...products, { ...updatedData, id: Date.now() }]);
    }
    setShowDrawer(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="products-page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Inventory</h1>
          <p className="page-subtitle">Manage products, track stock levels, and analyze value</p>
        </div>
        <button className="btn-add" onClick={() => handleOpenDrawer()}>
          <FaPlus /> Add Product
        </button>
      </div>

      {/* KPI STRIP (UPDATED WITH DETAILS) */}
      <div className="stats-strip">
        
        {/* Card 1: Total Products */}
        <div className="stat-card">
          <div className="icon-box blue"><FaBoxOpen /></div>
          <div className="stat-info">
            <h4>Total Inventory</h4>
            <p>{products.length} Products</p>
            <span className="stat-detail">Across {categories.length - 1} Categories</span>
          </div>
        </div>

        {/* Card 2: Total Value */}
        <div className="stat-card">
          <div className="icon-box green"><FaRupeeSign /></div>
          <div className="stat-info">
            <h4>Total Asset Value</h4>
            <p>₹{(totalValue / 100000).toFixed(2)} Lakh</p>
            <span className="stat-detail">Current stock valuation</span>
          </div>
        </div>

        {/* Card 3: Low Stock */}
        <div className="stat-card">
          <div className="icon-box orange"><FaExclamationCircle /></div>
          <div className="stat-info">
            <h4>Low Stock Alert</h4>
            <p>{lowStockCount} Items</p>
            <span className="stat-detail">Restock required soon</span>
          </div>
        </div>

        {/* Card 4: Out of Stock */}
        <div className="stat-card">
          <div className="icon-box red"><FaTimesCircle /></div>
          <div className="stat-info">
            <h4>Out of Stock</h4>
            <p>{outOfStockCount} Items</p>
            <span className="stat-detail">Not available for sale</span>
          </div>
        </div>

      </div>

      {/* TOOLBAR */}
      <div className="toolbar">
        <div className="search-bar">
          <FaSearch color="#94a3b8" />
          <input
            type="text"
            placeholder="Search by product name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="category-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* PRODUCTS GRID */}
      <div className="products-grid">
        {filteredProducts.map((item) => (
          <div className="product-card" key={item.id}>
            <div className="card-image">
              <img 
                src={item.image || "https://via.placeholder.com/300?text=No+Image"} 
                alt={item.name} 
              />
              <span className={`status-badge ${item.status.toLowerCase().replace(/ /g, "-")}`}>
                {item.status}
              </span>
            </div>
            
            <div className="card-details">
              <span className="card-category">{item.category}</span>
              <h3>{item.name}</h3>
              
              <div className="price-row">
                <span className="price">₹{item.price.toLocaleString()}</span>
                <span className="stock">Stock: {item.stock}</span>
              </div>
              
              <div className="card-actions">
                <button className="action-btn edit" onClick={() => handleOpenDrawer(item)}>
                  <FaEdit /> Edit
                </button>
                <button className="action-btn delete" onClick={() => handleDelete(item.id)}>
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* SIDE DRAWER FORM */}
      {showDrawer && (
        <div className="drawer-overlay" onClick={() => setShowDrawer(false)}>
          <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <h2>{currentProduct.id ? "Edit Product" : "New Item"}</h2>
                <p>Fill in the details below to update your inventory.</p>
              </div>
              <button className="close-drawer" onClick={() => setShowDrawer(false)}>
                <FaTimesCircle />
              </button>
            </div>

            <form onSubmit={handleSave} className="drawer-form">
              {/* Image Section */}
              <div className="image-edit-section">
                <label>Product Image</label>
                <div className="drawer-image-preview">
                  {currentProduct.image ? (
                    <img src={currentProduct.image} alt="Preview" />
                  ) : (
                    <div className="no-image-placeholder"><FaImage /></div>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Paste image URL here..."
                  value={currentProduct.image}
                  onChange={(e) => setCurrentProduct({ ...currentProduct, image: e.target.value })}
                />
              </div>

              {/* Name */}
              <div className="form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. iPhone 15"
                  value={currentProduct.name}
                  onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                />
              </div>

              {/* Category & Price Row */}
              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={currentProduct.category}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                  >
                    {categories.filter(c => c !== "All").map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={currentProduct.price}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, price: e.target.value })}
                  />
                </div>
              </div>

              {/* Stock */}
              <div className="form-group">
                <label>Stock Quantity</label>
                <input
                  type="number"
                  required
                  value={currentProduct.stock}
                  onChange={(e) => setCurrentProduct({ ...currentProduct, stock: e.target.value })}
                />
              </div>

              {/* Footer Actions */}
              <div className="drawer-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowDrawer(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-save-drawer">
                  Save Product <FaArrowRight />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;