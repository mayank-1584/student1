import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

interface SidebarProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen, toggleSidebar }) => {
  return (
    <nav className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h2>AI Counselor</h2>
      </div>
      <ul className="nav-list">
        <li className="nav-item">
          <NavLink to="/" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
            onClick={toggleSidebar}>
            {/* <span className="nav-icon">&#x1F3E0;</span> */}
            Dashboard
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/progress" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
            onClick={toggleSidebar}>
            {/* <span className="nav-icon">&#x1F4C8;</span> */}
            Academic Progress
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/appointments" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
            onClick={toggleSidebar}>
            {/* <span className="nav-icon">&#x1F4C5;</span> */}
            Appointments
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/wellness" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
            onClick={toggleSidebar}>
            {/* <span className="nav-icon">&#x1F9E0;</span> */}
            Wellness Test
          </NavLink>
        </li>
      </ul>

      <div className="sidebar-footer">
        <NavLink to="/logout" className="nav-link logout-link"
          onClick={toggleSidebar}>
          Logout
        </NavLink>
      </div>
    </nav>
  );
};

export default Sidebar;
