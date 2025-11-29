import React from "react";

export default function Home({ goToDsa }) {
  return (
    <div className="home-page">
      <h3>Welcome to your DSA Tracker!</h3>
      <p>Click below to start practicing:</p>
      <button className="stylish-button"onClick={goToDsa}>Go to DSA Tracker</button>
    </div>
  );
}
