import React from 'react';
import heroImg from '../assets/images/roomservice.webp';
import service1Img from '../assets/images/Breakfast.webp';
import service2Img from '../assets/images/meal.webp';
import service3Img from '../assets/images/Dinner.webp';

const RoomService = () => {
  return (
    <div className="room-service-page">

      {/* Hero Section */}
      <header
        className="relative bg-cover bg-center text-white text-center h-96 flex flex-col justify-center items-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Room Service</h1>
          <p className="text-lg md:text-2xl">
            Enjoy delicious meals and services delivered right to your room.
          </p>
        </div>
      </header>

      {/* Services Section */}
      <section className="services-section py-16 px-4 text-center bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-semibold text-orange-600 mb-12">
          Our Services
        </h2>

        <div className="services-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* Service 1 */}
          <div className="service-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={service1Img} alt="Breakfast Service" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">Breakfast Service</h3>
              <p className="text-gray-700 text-sm md:text-base">
                Fresh and healthy breakfast delivered to your room every morning.
              </p>
            </div>
          </div>

          {/* Service 2 */}
          <div className="service-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={service2Img} alt="In-Room Dining" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">In-Room Dining</h3>
              <p className="text-gray-700 text-sm md:text-base">
                Enjoy a wide variety of meals from our menu anytime in your room.
              </p>
            </div>
          </div>

          {/* Service 3 */}
          <div className="service-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={service3Img} alt="Beverages & Snacks" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">Beverages & Snacks</h3>
              <p className="text-gray-700 text-sm md:text-base">
                Refresh yourself with a variety of drinks and light snacks anytime.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default RoomService;
