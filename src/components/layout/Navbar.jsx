import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import "../../styles/navbar.css";
import IMG from "../../assets/images/logo.png";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navItems = [
    { label: 'Home', path: '/home' },
    { label: 'About', path: '/about' },
    { label: 'Service', path: '/service' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <Link to="/home" onClick={() => setIsMobileMenuOpen(false)}>
          <img
            src={IMG}  // use the imported variable here
            alt="Hotel Logo"
            style={{ height: "110px" }}
          />
        </Link>
      </div>

      {/* Navigation Container */}
      <div className="nav-container">
        {/* Navigation Links */}
        <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
          {navItems.map(({ label, path }) => (
            <li key={path}>
              <NavLink
                to={path}
                className="nav-button"
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Login Button */}
        <div className="login-btn">
          <NavLink to="/login" className="login-button" onClick={() => setIsMobileMenuOpen(false)}>
            Login
          </NavLink>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="mobile-menu-toggle" onClick={toggleMobileMenu}>
          <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}></span>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
            {navItems.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                className="mobile-nav-button"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <NavLink to="/login" className="mobile-login-button" onClick={() => setIsMobileMenuOpen(false)}>
              Login
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
