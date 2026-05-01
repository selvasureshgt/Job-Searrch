import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Briefcase, LogOut, User, Search, Home, Bookmark, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, icon, label }) => (
    <Link 
      to={to} 
      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${isActive(to) ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'}`}
      style={isActive(to) ? { backgroundColor: '#e0e7ff', color: 'var(--primary-color)' } : { color: 'var(--text-muted)' }}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );

  return (
    <header className="glass-header">
      <div className="container flex justify-between items-center">
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2">
          <div style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '0.5rem', borderRadius: '8px' }}>
            <Briefcase size={24} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)' }}>JobScout</span>
        </Link>
        
        {isAuthenticated ? (
          <>
            <nav className="flex items-center gap-4 hidden md:flex">
              <NavLink to="/dashboard" icon={<Home size={18} />} label="Dashboard" />
              <NavLink to="/search" icon={<Search size={18} />} label="Find Jobs" />
              <NavLink to="/saved" icon={<Bookmark size={18} />} label="Saved Jobs" />
              <NavLink to="/profile" icon={<User size={18} />} label="Profile" />
            </nav>

            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-slate-600 hover:text-red-500 transition-colors"
              style={{ background: 'none', padding: '0.5rem', color: 'var(--text-muted)' }}
            >
              <LogOut size={18} />
              <span className="hidden md:inline">Logout</span>
            </button>
          </>
        ) : (
          <nav className="flex items-center gap-4">
            <NavLink to="/login" icon={<LogIn size={18} />} label="Log In" />
            <Link to="/register" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
              Sign Up
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
