import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Search, Clock } from 'lucide-react';
import api from '../api/axios';

const DashboardPage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
          Welcome back, <span style={{ color: 'black', textDecoration: 'underline' }}>{profile?.name}</span>👋
        </h1>
        <p style={{ color: 'black', fontSize: '1.125rem', fontWeight: '500' }}>
          Here's what's happening with your job search today.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div style={{ flex: 1, backgroundColor: 'white', padding: '2rem', border: '2px solid black', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ backgroundColor: 'black', padding: '1rem', color: 'white', border: '2px solid black' }}>
            <Bookmark size={32} />
          </div>
          <div>
            <p style={{ color: 'black', fontWeight: 'bold' }}>Saved Jobs</p>
            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>{profile?._count?.savedJobs || 0}</h2>
          </div>
        </div>
      </div>

    </div>
  );
};

export default DashboardPage;
