import React from 'react';

const Loader = ({ count = 6 }) => {
  return (
    <div className="jobs-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="job-card" style={{ height: '240px' }}>
          <div className="skeleton" style={{ height: '28px', width: '70%', marginBottom: '0.5rem' }}></div>
          <div className="skeleton" style={{ height: '20px', width: '50%', marginBottom: '1.5rem' }}></div>
          
          <div className="skeleton" style={{ height: '16px', width: '40%', marginBottom: '0.5rem' }}></div>
          <div className="skeleton" style={{ height: '16px', width: '60%', marginBottom: '0.5rem' }}></div>
          <div className="skeleton" style={{ height: '16px', width: '30%', marginBottom: '2rem' }}></div>

          <div className="mt-auto flex justify-between items-center">
            <div className="skeleton" style={{ height: '24px', width: '80px', borderRadius: '999px' }}></div>
            <div className="skeleton" style={{ height: '36px', width: '100px', borderRadius: '8px' }}></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loader;
