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
      className={`flex items-center gap-2 px-3 py-2 transition-colors ${isActive(to) ? 'font-bold' : ''}`}
      style={isActive(to) ? { backgroundColor: 'black', color: 'white', border: '2px solid black' } : { color: 'black', border: '2px solid transparent' }}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );

  return (
    <header className="glass-header">
      <div className="container flex justify-between items-center">
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2">
          <div style={{ backgroundColor: 'black', color: 'white', padding: '0.5rem', border: '2px solid black' }}>
            <Briefcase size={24} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'black' }}>JobScout</span>
        </Link>
        
        {isAuthenticated ? (
          <>
            <nav className="flex items-center gap-4 hidden md:flex">
              <NavLink to="/dashboard" icon={<Home size={18} />} label="Dashboard" />
              <NavLink to="/search" icon={<Search size={18} />} label="Find Jobs" />
              <NavLink to="/saved" icon={<Bookmark size={18} />} label="Saved Jobs" />
            </nav>

            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 transition-colors"
              style={{ background: 'none', padding: '0.5rem', color: 'black', fontWeight: 'bold' }}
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
