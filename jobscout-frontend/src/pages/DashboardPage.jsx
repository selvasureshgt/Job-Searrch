import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Search, Clock } from 'lucide-react';
import api from '../api/axios';

const DashboardPage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchHistory, setSearchHistory] = useState([]);

  useEffect(() => {
    try {
      const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
      setSearchHistory(history);
    } catch (e) {
      console.error('Failed to load search history', e);
    }

    const fetchProfile = async () => {
      try {
        const res = await api.get('/user/profile');
        if (res.data) {
          setProfile(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch profile', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return <div className="container" style={{ padding: '3rem 1.5rem' }}>Loading dashboard...</div>;
  }

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Welcome back, <span style={{ color: 'var(--primary-color)' }}>{profile?.name}</span>👋
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>
          Here's what's happening with your job search today.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div style={{ flex: 1, backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '16px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ backgroundColor: '#e0e7ff', padding: '1rem', borderRadius: '12px', color: 'var(--primary-color)' }}>
            <Bookmark size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Saved Jobs</p>
            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>{profile?._count?.savedJobs || 0}</h2>
          </div>
        </div>

        <div style={{ flex: 1, backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '16px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ backgroundColor: '#d1fae5', padding: '1rem', borderRadius: '12px', color: '#059669' }}>
            <Search size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Total Searches</p>
            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>{searchHistory.length}</h2>
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '16px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={20} color="var(--primary-color)"/> Recent Searches
        </h3>
        {searchHistory.length > 0 ? (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {searchHistory.slice(-5).reverse().map((searchItem, idx) => (
              <li key={idx} style={{ padding: '1rem 0', borderBottom: idx !== Math.min(searchHistory.length - 1, 4) ? '1px solid var(--border)' : 'none', color: 'var(--text-main)' }}>
                "{searchItem}"
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>No recent searches found. <Link to="/search" style={{ color: 'var(--primary-color)', fontWeight: 500 }}>Start searching now.</Link></p>
        )}
      </div>

    </div>
  );
};

export default DashboardPage;
