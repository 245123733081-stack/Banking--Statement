import React from "react";

function Dashboard() {
  return (
    <div>
      <h1>Banking Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            width: "200px",
          }}
        >
          <h3>Total Accounts</h3>
          <p>120</p>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            width: "200px",
          }}
        >
          <h3>Total Balance</h3>
          <p>₹15,00,000</p>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            width: "200px",
          }}
        >
          <h3>Active Users</h3>
          <p>85</p>
        </div>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>Quick Actions</h2>
        <button>Add Account</button>
        <button style={{ marginLeft: "10px" }}>View Accounts</button>
        <button style={{ marginLeft: "10px" }}>Transactions</button>
      </div>
    </div>
  );
}

export default Dashboard;