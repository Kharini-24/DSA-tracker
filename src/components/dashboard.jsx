import React from "react";

function Dashboard() {
    const handleLogout = () => {
        localStorage.removeItem("token"); // remove token
        window.location.reload(); // reload app → goes back to login
      };
    
      return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h2>Welcome to Dashboard!</h2>
          <button onClick={handleLogout}>Logout</button>
        </div>
      );
}

export default Dashboard;
