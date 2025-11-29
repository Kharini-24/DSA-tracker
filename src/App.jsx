import React, { useState } from "react";
import Dsa from "./components/Dsa";
import Home from "./components/Home";
import "./app.css";

function App() {
  // state to track which page to show
  const [page, setPage] = useState("home"); // "home" or "dsa"

  return (
    <div className="app-container">
      <h1>DATA STRUCTURE AND ALGORITHM</h1>
      <h2>DSA Tracker</h2>

      {page === "home" && (
        <Home goToDsa={() => setPage("dsa")} />
      )}

      {page === "dsa" && (
        <Dsa goBack={() => setPage("home")} />
      )}
    </div>
  );
}

export default App;

