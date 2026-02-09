import React, { useState } from "react";
import "./Settings.css";

import {
  FaUser,
  FaLock,
  FaBell,
  FaSave,
  FaToggleOn,
  FaToggleOff,
  FaCreditCard,
  FaTrash,
  FaGlobe,
  FaClock
} from "react-icons/fa";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("General");

  // --- STATE: App Preferences (Replaces Profile Data) ---
  const [appPreferences, setAppPreferences] = useState({
    language: "English",
    timezone: "GMT+5:30 (India Standard Time)",
  });

  // --- STATE: Notifications ---
  const [notifications, setNotifications] = useState({
    emailOrder: true,
    emailPromo: false,
    pushOrder: true,
    pushMessage: true,
  });

  // --- STATE: Security ---
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: ""
  });

  // --- HANDLERS ---
  const handlePrefChange = (e) => {
    setAppPreferences({ ...appPreferences, [e.target.name]: e.target.value });
  };

  const handleToggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="settings-page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your account preferences and security.</p>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="settings-container">
        
        {/* TABS */}
        <div className="settings-tabs">
          <button 
            className={`tab-btn ${activeTab === "General" ? "active" : ""}`} 
            onClick={() => setActiveTab("General")}
          >
            <FaUser /> General
          </button>
          <button 
            className={`tab-btn ${activeTab === "Security" ? "active" : ""}`} 
            onClick={() => setActiveTab("Security")}
          >
            <FaLock /> Security
          </button>
          <button 
            className={`tab-btn ${activeTab === "Notifications" ? "active" : ""}`} 
            onClick={() => setActiveTab("Notifications")}
          >
            <FaBell /> Notifications
          </button>
          <button 
            className={`tab-btn ${activeTab === "Billing" ? "active" : ""}`} 
            onClick={() => setActiveTab("Billing")}
          >
            <FaCreditCard /> Billing
          </button>
        </div>

        {/* CONTENT AREA */}
        <div className="settings-content">
          
          {/* === TAB: GENERAL (Now App Preferences) === */}
          {activeTab === "General" && (
            <div className="tab-panel slide-up">
              <h3 className="section-title">App Preferences</h3>
              
              <div className="form-grid">
                <div className="form-group full-width">
                  <label><FaGlobe /> Language</label>
                  <select 
                    name="language" 
                    value={appPreferences.language} 
                    onChange={handlePrefChange}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>Hindi</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label><FaClock /> Timezone</label>
                  <select 
                    name="timezone" 
                    value={appPreferences.timezone} 
                    onChange={handlePrefChange}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  >
                    <option>GMT+5:30 (India Standard Time)</option>
                    <option>GMT+0:00 (London)</option>
                    <option>GMT-5:00 (New York)</option>
                    <option>GMT+9:00 (Tokyo)</option>
                  </select>
                </div>
              </div>

              <div className="action-row">
                <button className="primary-btn" onClick={handleSave}>
                  <FaSave /> Save Preferences
                </button>
              </div>
            </div>
          )}

          {/* === TAB: SECURITY === */}
          {activeTab === "Security" && (
            <div className="tab-panel slide-up">
              <h3 className="section-title">Change Password</h3>
              <div className="form-grid">
                <div className="form-group full-width">
                  <label>Current Password</label>
                  <input type="password" placeholder="Enter current password" />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" placeholder="Enter new password" />
                </div>
                <div className="form-group">
                  <label>Confirm Password</label>
                  <input type="password" placeholder="Confirm new password" />
                </div>
              </div>
              
              <div className="divider"></div>

              <h3 className="section-title text-danger">Danger Zone</h3>
              <div className="danger-zone">
                <div className="danger-text">
                  <h4>Delete Account</h4>
                  <p>Once you delete your account, there is no going back.</p>
                </div>
                <button className="danger-btn"><FaTrash /> Delete Account</button>
              </div>

              <div className="action-row">
                <button className="primary-btn" onClick={handleSave}>Update Password</button>
              </div>
            </div>
          )}

          {/* === TAB: NOTIFICATIONS === */}
          {activeTab === "Notifications" && (
            <div className="tab-panel slide-up">
              <h3 className="section-title">Email Notifications</h3>
              
              <div className="toggle-row">
                <div className="toggle-info">
                  <h4>Order Updates</h4>
                  <p>Receive emails about your order status.</p>
                </div>
                <button className="toggle-btn" onClick={() => handleToggle('emailOrder')}>
                   {notifications.emailOrder ? <FaToggleOn className="on" /> : <FaToggleOff className="off" />}
                </button>
              </div>

              <div className="toggle-row">
                <div className="toggle-info">
                  <h4>Promotional Offers</h4>
                  <p>Receive emails about new products and sales.</p>
                </div>
                <button className="toggle-btn" onClick={() => handleToggle('emailPromo')}>
                   {notifications.emailPromo ? <FaToggleOn className="on" /> : <FaToggleOff className="off" />}
                </button>
              </div>

              <div className="divider"></div>

              <h3 className="section-title">Push Notifications</h3>
              <div className="toggle-row">
                <div className="toggle-info">
                  <h4>New Messages</h4>
                  <p>Get notified when you receive a message.</p>
                </div>
                <button className="toggle-btn" onClick={() => handleToggle('pushMessage')}>
                   {notifications.pushMessage ? <FaToggleOn className="on" /> : <FaToggleOff className="off" />}
                </button>
              </div>
            </div>
          )}
          
          {/* === TAB: BILLING === */}
           {activeTab === "Billing" && (
            <div className="tab-panel slide-up">
               <div className="billing-card">
                  <div className="card-icon"><FaCreditCard /></div>
                  <h4>Payment Method</h4>
                  <p>Visa ending in 4242</p>
                  <button className="secondary-btn">Edit</button>
               </div>
               <div className="billing-history">
                 <h4>Billing History</h4>
                 <table className="simple-table">
                   <thead><tr><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
                   <tbody>
                     <tr><td>Oct 24, 2024</td><td>$29.00</td><td><span className="badge delivered">Paid</span></td></tr>
                     <tr><td>Sep 24, 2024</td><td>$29.00</td><td><span className="badge delivered">Paid</span></td></tr>
                   </tbody>
                 </table>
               </div>
            </div>
           )}

        </div>
      </div>
    </div>
  );
};

export default Settings;