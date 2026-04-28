import React, { useState } from "react";
import "../styles/contact.css";
import mapImage from "../assets/images/hop3rdimg.jpeg";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.message) {
      setMessage("Please fill in all fields");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
      const response = await fetch(`${apiUrl}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setMessage(data.message);
        setFormData({
          name: "",
          phone: "",
          message: "",
        });
      } else {
        setMessage(data.message || "Failed to send message");
      }
    } catch (error) {
      setMessage(`Error: ${error.message}`);
      console.error("Contact form error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="contact">
        <h2>Contact Us</h2>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Get in Touch</h3>

            <p><strong>Hotel Name:</strong> Odisha Pride</p>
            <p><strong>Address:</strong> Nayapalli, Bhubaneswar, Odisha, India</p>
            <p><strong>Phone:</strong> +91 7847830522</p>
            <p><strong>Email:</strong> info@hotelodishapride.com</p>
            <p><strong>Opening Hours:</strong> 8:00 AM - 11:00 PM</p>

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
              <div className="map-overlay">View Location</div>
            </a>
          </div>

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
                {loading ? "Sending..." : "Send Message"}
              </button>

              {message && <p style={{ marginTop: "10px", textAlign: "center" }}>{message}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
