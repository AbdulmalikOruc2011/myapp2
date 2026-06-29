import React, { useState } from "react";
import "./App.css";
function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isHomeOpen, setIsHomeOpen] = useState(false);
  const [isPagesOpen, setIsPagesOpen] = useState(false);
  return (
    <div className="app-layout">
      <div className={`sidebar ${isSidebarOpen ? "" : "closed"}`}>
        <div className="sidebar-header">Bootstrap Sidebar</div>
        <div className="sidebar-subheader">Dummy Heading</div>
        <ul className="menu-list">
          <li>
            <div className="menu-item" onClick={() => setIsHomeOpen(!isHomeOpen)}>
              <span className="menu-link-group"><span>🏠</span> Home</span>
              <span className="arrow">{isHomeOpen ? "▲" : "▼"}</span>
            </div>
            {isHomeOpen && (
              <ul className="submenu">
                <li className="submenu-item">Link 1</li>
                <li className="submenu-item">Link 2</li>
              </ul>
            )}
          </li>
          <li>
            <div className="menu-item">
              <span className="menu-link-group"><span>💼</span> About</span>
            </div>
          </li>
          <li>
            <div className="menu-item" onClick={() => setIsPagesOpen(!isPagesOpen)}>
              <span className="menu-link-group"><span>📄</span> Pages</span>
              <span className="arrow">{isPagesOpen ? "▲" : "▼"}</span>
            </div>
            {isPagesOpen && (
              <ul className="submenu">
                <li className="submenu-item">Page 1</li>
                <li className="submenu-item">Page 2</li>
              </ul>
            )}
          </li>
          <li>
            <div className="menu-item">
              <span className="menu-link-group"><span>🖼️</span> Portfolio</span>
            </div>
          </li>
          <li>
            <div className="menu-item">
              <span className="menu-link-group"><span>❓</span> FAQ</span>
            </div>
          </li>
          <li>
            <div className="menu-item">
              <span className="menu-link-group"><span>✉️</span> Contact</span>
            </div>
          </li>
        </ul>
      </div>
      <div className="main-wrapper">
        <nav className="navbar">
          <button className="toggle-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>☰</button>
          <ul className="nav-links">
            <li className="nav-item">page 1</li>
            <li className="nav-item">page 2</li>
            <li className="nav-item">page 3</li>
            <li className="nav-item">page 4</li>
          </ul>
        </nav>
        <div className="content-area">
          <div className="card">
            <div className="logo-box">
              <svg width="85" height="85" viewBox="-11.5 -10.23174 23 20.46348">
                <circle cx="0" cy="0" r="2.05" fill="#222"/>
                <g stroke="#222" strokeWidth="1" fill="none">
                  <ellipse rx="11" ry="4.2"/>
                  <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                  <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                </g>
              </svg>
              <span className="logo-text">reactstrap</span>
            </div>
            <div className="card-subtitle">Responsive Sidebar Template</div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;