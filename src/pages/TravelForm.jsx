

// src/Component/TravelForm.jsx
import React, { useState } from "react";

const TravelForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    room: "",
    members: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.room || !formData.members) {
      setMessage("⚠️ Please fill in all fields");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
      const response = await fetch(`${apiUrl}/travel`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          members: parseInt(formData.members)
        }),
      });

      const data = await response.json();

      if (data.success) {
        setMessage("✅ " + data.message);
        setFormData({ name: "", phone: "", room: "", members: "" });
      } else {
        // Show detailed validation errors if any
        if (data.errors && Array.isArray(data.errors)) {
          const errorMsg = data.errors.map(e => e.msg).join(", ");
          setMessage("❌ " + errorMsg);
        } else {
          setMessage("❌ " + (data.message || "Failed to submit form"));
        }
      }
    } catch (error) {
      setMessage("❌ Error: " + error.message);
      console.error("Travel form error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-red-100 to-red-200">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-red-700">Travel Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Room Number</label>
            <input
              type="text"
              name="room"
              value={formData.room}
              onChange={handleChange}
              placeholder="Enter your room number"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Number of Members</label>
            <input
              type="number"
              name="members"
              value={formData.members}
              onChange={handleChange}
              placeholder="Enter number of members"
              min="1"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors duration-300 font-semibold disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>

          {message && <p className="text-center mt-4">{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default TravelForm;