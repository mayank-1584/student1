import React from 'react';

const Dashboard = () => {
  return (
    <div>
      <div className="glass-card student-info-card">
        <h2 className="card-header">Student Profile</h2>
        <div className="profile-content-wrapper">
          <dl className="info-grid">
            <dt>Name</dt>
            <dd>Sahil Sharma</dd>

            <dt>Branch</dt>
            <dd>Mechanical Engineering</dd>

            <dt>Year</dt>
            <dd>4th Year</dd>

            <dt>Section</dt>
            <dd>ME-1</dd>

            <dt>Enrollment No.</dt>
            <dd>04115603621</dd>

            <dt>Email</dt>
            <dd>sahil.sharma@example.com</dd>
          </dl>
          <div className="profile-icon">&#x1F9B9;</div>
        </div>
      </div>

      

    </div>
  );
};

export default Dashboard;