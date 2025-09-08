
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navigation.scss';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <i className="fas fa-magic"></i>
          FolioAura
        </Link>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <i className="fas fa-home"></i>
            Home
          </Link>
          <Link 
            to="/templates" 
            className={`nav-link ${isActive('/templates') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <i className="fas fa-th-large"></i>
            Templates
          </Link>
          <Link 
            to="/builder" 
            className={`nav-link ${isActive('/builder') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <i className="fas fa-tools"></i>
            Builder
          </Link>
          <Link 
            to="/faq" 
            className={`nav-link ${isActive('/faq') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <i className="fas fa-question-circle"></i>
            FAQ
          </Link>
          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <i className="fas fa-envelope"></i>
            Contact
          </Link>
          <Link 
            to="/login" 
            className={`nav-link login-btn ${isActive('/login') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            <i className="fas fa-sign-in-alt"></i>
            Login
          </Link>
        </div>

        <div className="nav-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
