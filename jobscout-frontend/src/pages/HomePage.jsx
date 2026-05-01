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
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem', color: 'var(--text-main)', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
          Your Next <span style={{ color: 'var(--primary-color)' }}>Dream Job</span> Is Only A Search Away
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          JobScout connects top talent with incredible opportunities. Search thousands of listings to find your perfect fit today.
        </p>
      </div>

      <div style={{ width: '100%', maxWidth: '800px' }}>
        <SearchBar onSearch={handleSearch} />
      </div>
    </div>
  );
};

export default HomePage;
