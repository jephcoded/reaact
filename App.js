import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [time, setTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString();

  return (
    <div className={`app-container ${darkMode ? "dark" : "light"}`}>
      <div className="clock-box">
        {/* Clock */}
        <h1 className="clock">{formattedTime}</h1>

        {/* Theme toggle button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="toggle-btn"
        >
          {darkMode ? "Switch to Light Mode 🌞" : "Switch to Dark Mode 🌙"}
        </button>
      </div>

      {/* Footer */}
      <footer className="footer">Designed by Jephcoded 💻</footer>
    </div>
  );
}




