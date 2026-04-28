import React from 'react';
import { Link } from 'react-router-dom';
import "../../styles/footer.css";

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
            <li><Link to="/home">Home</Link></li>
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
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99h-2.54V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.76-1.61 1.54V12h2.74l-.44 2.89h-2.3v6.99C18.34 21.12 22 16.99 22 12Z" />
              </svg>
              Facebook
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm6.5-.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-6.5 2.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
              </svg>
              Instagram
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.26 4.26 0 0 0 1.88-2.35 8.48 8.48 0 0 1-2.7 1.03 4.24 4.24 0 0 0-7.2 3.87A12.04 12.04 0 0 1 3.1 4.9a4.22 4.22 0 0 0 1.31 5.66 4.22 4.22 0 0 1-1.92-.53v.05a4.24 4.24 0 0 0 3.4 4.16 4.25 4.25 0 0 1-1.91.07 4.24 4.24 0 0 0 3.96 2.95A8.5 8.5 0 0 1 2 19.54a12.01 12.01 0 0 0 6.5 1.9c7.8 0 12.07-6.46 12.07-12.07 0-.18-.01-.36-.02-.54A8.63 8.63 0 0 0 24 5.5a8.48 8.48 0 0 1-2.54.7Z" />
              </svg>
              Twitter
            </a>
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
