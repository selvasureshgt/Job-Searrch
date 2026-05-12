import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ onSearch, isLoading }) => {
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (role.trim() && location.trim() && onSearch) {
      onSearch(role, location);
    }
  };

  return (
    <div style={{
      background: 'white',
      padding: '1.5rem',
      border: '2px solid black',
      marginBottom: '2rem',
      maxWidth: '800px',
      margin: '0 auto 2rem auto',
      position: 'relative'
    }}>
      <form onSubmit={handleCustomSubmit} className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'black' }}>Role</label>
          <div className="relative">
            <Search size={20} style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'black' }} />
            <input 
              type="text" 
              placeholder="e.g. Frontend Developer" 
              className="input-field"
              style={{ marginTop: 0, marginBottom: 0, paddingLeft: '2.5rem' }}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="flex-1 relative">
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'black' }}>Location</label>
          <div className="relative">
            <MapPin size={20} style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'black' }} />
            <input 
              type="text" 
              placeholder="e.g. Remote, Mumbai" 
              className="input-field"
              style={{ marginTop: 0, marginBottom: 0, paddingLeft: '2.5rem' }}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="flex items-end flex-col justify-end" style={{ minWidth: '150px' }}>
          <button type="submit" className="btn-primary" disabled={isLoading} style={{ height: '44px', width: '100%', marginBottom: !isAuthenticated ? '4px' : '0' }}>
            {isLoading ? 'Searching...' : 'Search Jobs'}
          </button>
          {!isAuthenticated && (
            <span style={{ fontSize: '0.75rem', color: 'black', textAlign: 'center', width: '100%', fontWeight: 'bold' }}>
              Login is required to view job listings.
            </span>
          )}
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
