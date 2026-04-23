import React from 'react';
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
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/service">Services</a></li>
            <li><a href="/contact">Contact</a></li>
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
            <a href="#" target="_blank" rel="noreferrer">Facebook</a>
            <a href="#" target="_blank" rel="noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noreferrer">Twitter</a>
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
