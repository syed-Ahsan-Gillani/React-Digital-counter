import { useState } from "react";
import img from "./assets/downloadd.jpg";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0);

  // Determine the dynamic modifier class based on the counter state
  let statusClass = "zero";
  if (count > 0) statusClass = "positive";
  if (count < 0) statusClass = "negative";

  return (
    <div className="app-container" >
      
      {/* Main Glassmorphism Card */}
      <div className={`clicker-card ${statusClass}`}>
        
        <h1 className="card-title">Digital Clicker</h1>
        <p className="card-subtitle">Welcome</p>

        {/* Big Animated Counter Display */}
        <div className="counter-wrapper">
          <span 
            className="number-display"
            key={count} // Forcing re-render resets CSS transitions, triggering a live pulse on change
          >
            {count}
          </span>
        </div>

        {/* Control Buttons */}
        <div className="button-group">
          <button 
            className="action-btn minus-btn"
            onClick={() => setCount(count - 1)}
          >
            −
          </button>

          <button 
            className="action-btn plus-btn"
            onClick={() => setCount(count + 1)}
          >
            +
          </button>
        </div>

        {/* Reset Button */}
        <button
  className="action-btn reset-btn"
  onClick={() => {
    // 1. Ek confirmation dialog box show hoga
    const confirmReset = window.confirm("confirm reset counter?");
    
    // 2. Agar user 'OK' par click karega, tabhi count 0 hoga
    if (confirmReset) {
      setCount(0);
    }
  }}
>
  Reset Counter
</button>

      </div>
    </div>
  );
}