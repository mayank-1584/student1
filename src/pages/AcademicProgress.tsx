import React from 'react';

const AcademicProgress = () => {
  return (
    <div className="glass-card">
      <h2 className="card-header">Academic Progress</h2>
      <div className="card-content">
        <p>Your current GPA is <strong>3.8</strong>.</p>
        <p>You have completed <strong>72%</strong> of your required credits.</p>
        <p>Keep up the great work! Your current trajectory is excellent.</p>
        <h3>Course Breakdown:</h3>
        <ul>
          <li><strong>Data Structures:</strong> A-</li>
          <li><strong>Algorithms:</strong> B+</li>
          <li><strong>Database Management:</strong> A</li>
          <li><strong>Operating Systems:</strong> A-</li>
          <li><strong>Web Development:</strong> A+</li>
        </ul>
        <h3>Semester Performance:</h3>
        <p><strong>Fall 2024:</strong> GPA 3.9 (5 courses)</p>
        <p><strong>Spring 2025:</strong> GPA 3.7 (4 courses)</p>
        <p>Your academic standing is currently <strong>Excellent</strong>. Continue to engage with your coursework and seek support when needed.</p>
      </div>
    </div>
  );
};

export default AcademicProgress;
