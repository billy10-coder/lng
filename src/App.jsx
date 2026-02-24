import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
    
      <nav className="navbar">
        <h1>My App</h1>
        <div className="nav-buttons">
          <button>Home</button>
          <button>About</button>
          <button>Contact</button>
        </div>
        <div className="visit">
           <button>VISIT US</button>
        </div>
      </nav>

    
      <main className="main-content">
        <p>Welcome to my React page! This is a simple paragraph in the body.</p>
      </main>
    </div>
  );
}

export default App;
