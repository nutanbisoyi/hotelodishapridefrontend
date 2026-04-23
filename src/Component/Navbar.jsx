import React from 'react';
import { Link } from 'react-router-dom';
import "./navbar.css";
import IMG from "./logo.png"; // imported logo

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <Link to="/">
          <img 
            src={IMG}  // use the imported variable here
            alt="Hotel Logo" 
            style={{ height: "110px" }} 
          />
        </Link>
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/service">Service</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;

