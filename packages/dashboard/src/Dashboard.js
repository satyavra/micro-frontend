import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Total Users</h3>
          <p className="metric">1,234</p>
        </div>
        <div className="card">
          <h3>Revenue</h3>
          <p className="metric">$45,678</p>
        </div>
        <div className="card">
          <h3>Active Projects</h3>
          <p className="metric">42</p>
        </div>
        <div className="card">
          <h3>Conversion Rate</h3>
          <p className="metric">3.2%</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
