import React from 'react';

const Appointments = () => {
  return (
    <div className="glass-card">
      <h2 className="card-header">Appointments</h2>
      <div className="card-content">
        <p>You have an upcoming meeting with <strong>Dr. Anya Sharma</strong>.</p>
        <p>Date: September 20, 2025 at 2:30 PM</p>
        <p>Topic: Course Selection for Next Semester</p>
        <button className="neon-button" style={{ marginTop: '1rem' }}>Book a New Appointment</button>
      </div>
    </div>
  );
};

export default Appointments;
