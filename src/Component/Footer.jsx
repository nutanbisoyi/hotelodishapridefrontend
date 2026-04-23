import React from 'react';
import { Link } from 'react-router-dom';
import "./footer.css";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-container">

        {/* Logo / Name */}
        <div className="footer-logo">
          <h2>Odisha Pride</h2>
          <p>Experience the true taste of Odisha</p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/service">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><strong>Address:</strong> 123 Nayapalli, Bhubaneswar, Odisha</p>
          <p><strong>Phone:</strong> +91 7847830522</p>
          <p><strong>Email:</strong> info@hotelodishapride.com</p>
        </div>

        {/* Social Media */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <button onClick={() => window.open('#', '_blank')} className="social-link">Facebook</button>
            <button onClick={() => window.open('#', '_blank')} className="social-link">Instagram</button>
            <button onClick={() => window.open('#', '_blank')} className="social-link">Twitter</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Odisha Pride. All Rights Reserved.</p>
      </div>
    </div>
  );
}

export default Footer;
