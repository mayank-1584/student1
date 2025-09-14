import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import Layout Components
import Sidebar from './components/Sidebar';

// Import Page Components
import Dashboard from './pages/Dashboard';
import AcademicProgress from './pages/AcademicProgress';
import Appointments from './pages/Appointments';
import WellnessTest from './pages/WellnessTest';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <Router>
      <div className="snow-container">
        {Array.from({ length: 10 }).map((_, i) => (
          <div className="snowflake" key={i} />
        ))}
      </div>
      <div className={`app-layout ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <main className="main-content">
          <button className="hamburger-menu" onClick={toggleSidebar}>
            &#9776;
          </button>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/progress" element={<AcademicProgress />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/wellness" element={<WellnessTest />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
