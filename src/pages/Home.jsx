//
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import image2 from "../assets/images/poster 2.jpg";
import hop1st from "../assets/images/hop1stimg.jpeg";
import hop3rdimg from "../assets/images/hop3rdimg.jpeg";
import odiathali from "../assets/images/Odiathali.jpg";
import merraigeparty from "../assets/images/merraigeparty.png";
import pakhalImg from "../assets/images/pakhalaimg.webp";
import roomImg from "../assets/images/hotel-room.jpg";
import banquetImg from "../assets/images/Event-hall.jpeg";
import serviceImg from "../assets/images/roomservice.webp";
import mapImage from "../assets/images/hop3rdimg.jpeg";

const Home = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Handle hash scrolling on mount and when URL changes
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const element = document.getElementById(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.message) {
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

  const services = [
    {
      title: "Odisha Traditional Food",
      img: pakhalImg,
      path: "/food",
      desc: "Experience authentic Odia dishes like Dalma, Chuda Mix, and Chhena Poda made with love and tradition."
    },
    {
      title: "Luxury Rooms",
      img: roomImg,
      path: "/luxuryrooms",
      desc: "Comfortable and well-furnished rooms for a relaxing stay."
    },
    {
      title: "Banquet & Events",
      img: banquetImg,
      path: "/BanquetEvents",
      desc: "Perfect space for weddings, parties, and events."
    },
    {
      title: "Room Service",
      img: serviceImg,
      path: "/RoomService",
      desc: "Enjoy our 24/7 room service anytime."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div
        id="home"
        className="min-h-screen w-full flex flex-col justify-center items-center bg-cover bg-center relative overflow-hidden"
        style={{ backgroundImage: `url(${image2})` }}
      >
        {/* Gradient Overlay with local hop2 image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to bottom right, rgba(0,0,0,0.8), rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(${hop1st})`
          }}
        ></div>

        {/* Content */}
        <div className="relative flex flex-col items-center animate-fadeIn">
          {/* Glowing Circle SVG */}
          <div className="animate-float">
            <svg viewBox="0 0 320 320" width="400" height="400">
              <defs>
                <path id="topArc" d="M 20,160 A 140,140 0 0,1 300,160" />
                <path id="bottomArc" d="M 40,185 A 120,120 0 0,0 280,185" />
                <clipPath id="clip">
                  <circle cx="160" cy="160" r="115" />
                </clipPath>
              </defs>

              <image
                href={image2}
                x="0"
                y="0"
                width="320"
                height="320"
                clipPath="url(#clip)"
                preserveAspectRatio="xMidYMid slice"
              />

              <circle
                cx="160"
                cy="160"
                r="135"
                fill="none"
                stroke="url(#grad)"
                strokeWidth="3"
                className="animate-spin-slow"
              />

              <text
                fill="#fff"
                fontSize="20"
                fontWeight="600"
                letterSpacing="2"
                style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.9))" }}
              >
                <textPath href="#topArc" startOffset="50%" textAnchor="middle">
                  WELCOME TO HOTEL ODISHA PRIDE
                </textPath>
              </text>

              <text
                fill="#ddd"
                fontSize="12"
                letterSpacing="2"
                style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.9))" }}
              >
                <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
                  Culture • Tradition • Luxury
                </textPath>
              </text>
            </svg>
          </div>

          {/* Title & Button */}
          <h1 className="text-white text-3xl md:text-4xl font-bold mt-6 tracking-wide">
            Hotel Odisha Pride
          </h1>
          <p className="text-gray-300 text-sm mt-2">
            Experience Elegance & Tradition
          </p>
          <button
            onClick={() => navigate("/login")}
            className="mt-8 px-10 py-3 bg-gradient-to-r from-red-400 via-red-500 to-red-600 text-white font-semibold rounded-full shadow-xl hover:scale-110 hover:shadow-red-400/60 active:scale-95 transition-all duration-300"
          >
            Get Started
          </button>
        </div>

        {/* Animations */}
        <style>
          {`
            .animate-fadeIn {
              animation: fadeIn 1.2s ease-in-out;
            }
            .animate-float {
              animation: float 4s ease-in-out infinite;
            }
            .animate-spin-slow {
              animation: spin 12s linear infinite;
            }
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(30px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes float {
              0%,100% { transform: translateY(0); }
              50% { transform: translateY(-10px); }
            }
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>

      {/* About Section */}
      <section id="" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-600 mb-4">About Us</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Welcome to our hotel, where tradition meets taste and every meal tells a story of Odisha's rich culinary heritage.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                We proudly serve authentic Odisha traditional food, prepared using age-old recipes passed down through generations.
                From the comforting flavors of Dalma and Santula to the irresistible sweetness of Chuda Mix and Chhena Poda,
                every dish reflects the culture, simplicity, and soul of Odisha.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our chefs carefully select fresh, locally sourced ingredients and cook with traditional methods to preserve
                the original taste and nutrition. We believe food should not only satisfy hunger but also connect you to the roots of our land.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img src={hop3rdimg} alt="Our Building" className="rounded-lg shadow-lg" />
              <img src={odiathali} alt="Odia Thali" className="rounded-lg shadow-lg" />
              <img src={merraigeparty} alt="Marriage Party" className="rounded-lg shadow-lg col-span-2" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="service" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-600 mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer" onClick={() => navigate(service.path)}>
                <img src={service.img} alt={service.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-600 mb-4">Contact Us</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h3>

              <div className="space-y-4">
                <p className="flex items-center text-gray-700">
                  <span className="font-semibold w-20">Hotel:</span> Odisha Pride
                </p>
                <p className="flex items-center text-gray-700">
                  <span className="font-semibold w-20">Address:</span> Nayapalli, Bhubaneswar, Odisha, India
                </p>
                <p className="flex items-center text-gray-700">
                  <span className="font-semibold w-20">Phone:</span> +91 7847830522
                </p>
                <p className="flex items-center text-gray-700">
                  <span className="font-semibold w-20">Email:</span> info@hotelodishapride.com
                </p>
                <p className="flex items-center text-gray-700">
                  <span className="font-semibold w-20">Hours:</span> 8:00 AM - 11:00 PM
                </p>
              </div>

              {/* Map Image */}
              <div className="mt-6">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Nayapalli+Bhubaneswar+Odisha+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <img
                    src={mapImage}
                    alt="Hotel Location Map"
                    className="w-full rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  />
                  <div className="text-center mt-2 text-red-600 font-semibold">View Location</div>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200 transition-all duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Phone No</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="Your Phone No"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200 transition-all duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    id="message"
                    rows="5"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200 transition-all duration-200 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>

                {message && (
                  <div className={`text-center p-3 rounded-lg ${
                    message.includes("✅") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                  }`}>
                    {message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
