import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Activity, User } from 'lucide-react';
import './Navbar.css';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
  const location = useLocation();

  React.useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
    };
    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Book Appointment', path: '/booking' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="10" fill="#1d4ed8"/>
            <path d="M10 20H14L17 12L21 28L24 20H30" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div className="logo-text-group">
            <span className="logo-name">Cure AI</span>
            <span className="logo-tagline">Your AI Healthcare Assistant</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="navbar-links desktop-only">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Language + Sign Up */}
        <div className="navbar-actions desktop-only">
          <select className="language-selector-nav">
            <option value="en">English</option>
            <option value="hi">Hindi (हिंदी)</option>
            <option value="pa">Punjabi (ਪੰਜਾਬੀ)</option>
          </select>
          {isLoggedIn ? (
            <Link to="/profile" className="signup-btn" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={16} /> My Profile
            </Link>
          ) : (
            <Link to="/login" className="signup-btn">Login / Sign Up</Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}
          <div className="mobile-actions">
            {isLoggedIn ? (
              <Link to="/profile" className="signup-btn" style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} onClick={closeMenu}>
                <User size={16} /> My Profile
              </Link>
            ) : (
              <Link to="/login" className="signup-btn" style={{ textAlign: 'center', width: '100%', display: 'block' }} onClick={closeMenu}>
                Login / Sign Up
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
