import React from 'react';
import heroImg from './hotel-room.jpg';
import room1Img from './Deluxe-Room.jpg';
import room2Img from './executive-suite.jpg';
import room3Img from './presidential-suite.jpg';

const luxuryrooms = () => {
  return (
    <div className="luxury-room-page">

      {/* Hero Section */}
      <header
        className="relative bg-cover bg-center text-white text-center h-96 flex flex-col justify-center items-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Experience Luxury Stay</h1>
          <p className="text-lg md:text-2xl">Indulge in comfort, elegance, and world-class hospitality.</p>
        </div>
      </header>

      {/* Rooms Section */}
      <section className="rooms-section py-16 px-4 text-center bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-semibold text-red-600 mb-12">Our Luxury Rooms</h2>

        <div className="rooms-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* Room 1 */}
          <div className="room-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={room1Img} alt="Deluxe Room" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-red-500 mb-2">Deluxe Room</h3>
              <p className="text-gray-700 text-sm md:text-base">
                Spacious room with king-size bed, modern interiors, and city view.
              </p>
            </div>
          </div>

          {/* Room 2 */}
          <div className="room-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={room2Img} alt="Executive Suite" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-red-500 mb-2">Executive Suite</h3>
              <p className="text-gray-700 text-sm md:text-base">
                Premium suite with separate living area, luxury bath, and premium services.
              </p>
            </div>
          </div>

          {/* Room 3 */}
          <div className="room-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={room3Img} alt="Presidential Suite" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-red-500 mb-2">Presidential Suite</h3>
              <p className="text-gray-700 text-sm md:text-base">
                Ultimate luxury with private lounge, jacuzzi, and personalized services.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default luxuryrooms;