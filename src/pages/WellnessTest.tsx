import React from 'react';

const WellnessTest = () => {
  return (
    <div className="glass-card">
      <h2 className="card-header">Wellness Score & Psychometric Test</h2>
      <div className="card-content">
        <p>Your latest psychometric test results indicate a positive mindset.</p>
        <p>Taking the test periodically helps us provide the best support for you.</p>
        <button className="neon-button" style={{ marginTop: '1rem' }}>Take or Review Test</button>
      </div>
    </div>
  );
};

export default WellnessTest;
