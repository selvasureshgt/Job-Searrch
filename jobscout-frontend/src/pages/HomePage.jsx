import React from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';

const HomePage = () => {
  const navigate = useNavigate();

  const handleSearch = (role, location) => {
    navigate(`/search?role=${encodeURIComponent(role)}&location=${encodeURIComponent(location)}`);
  };

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: '800px' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem', color: 'black', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
          Find your job
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'black', marginBottom: '2rem', fontWeight: '500' }}>
          Search job opportunities based on your roles
        </p>
      </div>

      <div style={{ width: '100%', maxWidth: '800px' }}>
        <SearchBar onSearch={handleSearch} />
      </div>
    </div>
  );
};

export default HomePage;
