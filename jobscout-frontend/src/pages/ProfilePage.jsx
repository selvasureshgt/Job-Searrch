import React, { useEffect, useState } from 'react';
import { User, Mail, Calendar, LogOut } from 'lucide-react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { logout } = useAuth();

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

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <div className="container" style={{ padding: '3rem 1.5rem' }}>Loading profile...</div>;

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>
      <div style={{ backgroundColor: 'white', padding: '3rem', border: '2px solid black' }}>
        
        <div className="flex flex-col md:flex-row items-center gap-8 mb-8" style={{ borderBottom: '2px solid black', paddingBottom: '2rem' }}>
          <div style={{ width: '120px', height: '120px', backgroundColor: 'black', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 600, border: '2px solid black' }}>
            {profile?.name?.charAt(0).toUpperCase()}
          </div>
          <div style={{ flex: 1, textAlign: 'center' }} className="md:!text-left">
            <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>{profile?.name}</h1>
            <div className="flex flex-col gap-2 mt-4" style={{ color: 'black', fontWeight: 'bold' }}>
              <span className="flex items-center justify-center md:justify-start gap-2"><Mail size={18} /> {profile?.email}</span>
              <span className="flex items-center justify-center md:justify-start gap-2"><Calendar size={18} /> Member since {new Date(profile?.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Account Stats</h2>
          <div className="flex gap-4">
            <div style={{ padding: '1.5rem', backgroundColor: 'white', border: '2px solid black', flex: 1, textAlign: 'center' }}>
              <p style={{ fontSize: '0.875rem', color: 'black', fontWeight: 'bold' }}>Saved Jobs</p>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{profile?._count?.savedJobs || 0}</h3>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button onClick={handleLogout} className="flex items-center gap-2" style={{ color: 'white', background: 'black', padding: '0.75rem 1.5rem', fontWeight: 'bold', margin: '0 auto', border: '2px solid black' }}>
            <LogOut size={18} />
            Sign Out
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
