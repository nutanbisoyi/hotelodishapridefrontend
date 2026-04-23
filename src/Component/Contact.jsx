//
import React, { useState } from 'react';
import "./contact.css";
import Home2 from './Home2';
import mapImage from './hop3rdimg.jpeg'; // ✅ IMPORTANT (fix image path)

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: '',
    location: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    if (!formData.name || !formData.phone || !formData.email || !formData.category || !formData.location || !formData.message) {
      setMessage('⚠️ Please fill in all fields');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiUrl}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        setMessage('✅ ' + data.message);
        setFormData({
          name: '',
          phone: '',
          email: '',
          category: '',
          location: '',
          message: ''
        });
      } else {
        setMessage('❌ ' + (data.message || 'Failed to send message'));
      }
    } catch (error) {
      setMessage('❌ Error: ' + error.message);
      console.error('Contact form error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Home2 />

      <div className="contact">
        <h2>Contact Us</h2>

        <div className="contact-container">

          {/* Contact Info */}
          <div className="contact-info">
            <h3>Get in Touch</h3>

            <p><strong>Hotel Name:</strong> Odisha Pride</p>
            <p><strong>Address:</strong> Nayapalli, Bhubaneswar, Odisha, India</p>
            <p><strong>Phone:</strong> +91 7847830522</p>
            <p><strong>Email:</strong> info@hotelodishapride.com</p>
            <p><strong>Opening Hours:</strong> 8:00 AM - 11:00 PM</p>

            {/* Map Image */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Nayapalli+Bhubaneswar+Odisha+India"
              target="_blank"
              rel="noopener noreferrer"
              className="map-link"
            >
              <img
                src={mapImage}
                alt="Odisha Pride Hotel Location Map"
                className="map-image"
                loading="lazy"
              />
              <div className="map-overlay">
                 View Location
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <form onSubmit={handleSubmit}>

              <label htmlFor="name">Full Name</label>
              <input 
                id="name" 
                type="text" 
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleChange}
                required 
              />

              <label htmlFor="phone">Phone No</label>
              <input 
                id="phone" 
                type="tel" 
                placeholder="Your Phone No" 
                value={formData.phone}
                onChange={handleChange}
                required 
              />

              <label htmlFor="email">Email</label>
              <input 
                id="email" 
                type="email" 
                placeholder="Your Email" 
                value={formData.email}
                onChange={handleChange}
                required 
              />

              <label htmlFor="category">Select Category</label>
              <select 
                id="category" 
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">--Select Category--</option>
                <option value="Rooms">Rooms</option>
                <option value="Events">Events</option>
                <option value="Others">Others</option>
              </select>

              <label htmlFor="location">Select Location</label>
              <select 
                id="location" 
                value={formData.location}
                onChange={handleChange}
                required
              >
                <option value="">--Venue--</option>
                <option value="Bhubaneswar">Bhubaneswar</option>
                <option value="Puri">Puri</option>
                <option value="Gopalpur">Gopalpur</option>
                <option value="Konark">Konark</option>
              </select>

              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                rows="5" 
                placeholder="Your Message" 
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>

              <button type="submit" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>

              {message && <p style={{ marginTop: '10px', textAlign: 'center' }}>{message}</p>}

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;