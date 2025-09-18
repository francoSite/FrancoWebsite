import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../logo.png';

const Header: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setIsMobileMenuOpen(false);
    if (isMobileMenuOpen) {
      document.addEventListener('click', handleClickOutside);
    }
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo-container">
          <img src={logo} alt="Franco Logo" className="logo" />
        </Link>
        {/* Desktop Navigation */}
        <nav className="nav desktop-nav">
          <Link to="/" className={isActive('/') ? 'active' : ''}>
            Home
          </Link>
          <Link to="/products" className={isActive('/products') ? 'active' : ''}>
            Products
          </Link>
          <Link to="/color-shades" className={isActive('/color-shades') ? 'active' : ''}>
            Color Shades
          </Link>
          <Link to="/tools" className={isActive('/tools') ? 'active' : ''}>
            Tools
          </Link>
          <Link to="/about" className={isActive('/about') ? 'active' : ''}>
            About Us
          </Link>
          <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>
            Contact Us
          </Link>
        </nav>

        {/* Mobile Burger Menu Button */}
        <button 
          className={`burger-menu ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span className="burger-line"></span>
          <span className="burger-line"></span>
          <span className="burger-line"></span>
        </button>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={isActive('/') ? 'active' : ''}>
            Home
          </Link>
          <Link to="/products" className={isActive('/products') ? 'active' : ''}>
            Products
          </Link>
          <Link to="/color-shades" className={isActive('/color-shades') ? 'active' : ''}>
            Color Shades
          </Link>
          <Link to="/tools" className={isActive('/tools') ? 'active' : ''}>
            Tools
          </Link>
          <Link to="/about" className={isActive('/about') ? 'active' : ''}>
            About Us
          </Link>
          <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
