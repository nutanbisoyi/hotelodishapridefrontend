import React from "react";
import { useNavigate } from "react-router-dom";

import puri from "../assets/images/Puri.jpg.jpeg";
import konark from "../assets/images/Konark.png";
import chilika from "../assets/images/Chilika.jpg.jpeg";

const OtherServices = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50">
      <div className="relative h-[70vh] flex items-center justify-center text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Ocean travel background"
          className="absolute w-full h-full object-cover brightness-50"
        />

        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Travel Services for Our Hotel Guests
          </h1>
          <p className="text-lg">
            Explore Odisha with comfort, safety & guided tours
          </p>
        </div>
      </div>

      <section className="py-16 px-6 md:px-20">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-12">
          Guest Travel Facilities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">
            <h3 className="text-xl font-bold mb-2">Pickup & Drop</h3>
            <p className="text-gray-600">
              We provide safe airport and railway station pickup & drop for guests.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">
            <h3 className="text-xl font-bold mb-2">Guided Tours</h3>
            <p className="text-gray-600">
              Explore famous places with our professional local tour guides.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">
            <h3 className="text-xl font-bold mb-2">Travel Packages</h3>
            <p className="text-gray-600">
              Customized Odisha tour packages for families and tourists.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 px-6 md:px-20 bg-white">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-10">
          Nearby Tourist Places
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl overflow-hidden shadow hover:shadow-xl transition">
            <img src={puri} alt="Puri Beach" className="h-52 w-full object-cover" />
            <div className="p-5">
              <h3 className="font-bold text-lg">Puri</h3>
              <p className="text-gray-600 text-sm mt-1">
                Famous sea beach near Jagannath Temple.
              </p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-xl overflow-hidden shadow hover:shadow-xl transition">
            <img src={konark} alt="Konark Sun Temple" className="h-52 w-full object-cover" />
            <div className="p-5">
              <h3 className="font-bold text-lg">Konark Temple</h3>
              <p className="text-gray-600 text-sm mt-1">
                UNESCO World Heritage Sun Temple.
              </p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-xl overflow-hidden shadow hover:shadow-xl transition">
            <img src={chilika} alt="Chilika Lake" className="h-52 w-full object-cover" />
            <div className="p-5">
              <h3 className="font-bold text-lg">Chilika Lake</h3>
              <p className="text-gray-600 text-sm mt-1">
                Asia's largest lagoon with dolphins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 text-center py-16 px-6">
        <h2 className="text-3xl font-bold mb-3">
          Make Your Stay Memorable
        </h2>

        <p className="mb-6">
          Book travel assistance with Hotel Odisha Pride
        </p>

        <button
          onClick={() => navigate("/Travelform")}
          className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
        >
          Book Now!
        </button>
      </section>
    </div>
  );
};

export default OtherServices;
