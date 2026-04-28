import React from 'react';
import heroImg from '../assets/images/Event-hall.jpeg';
import event1Img from '../assets/images/wedding-hall.jpeg';
import event2Img from '../assets/images/corporare-hall.jpg';
import event3Img from '../assets/images/private-party.webp';

const BanquetEvents = () => {
  return (
    <div className="banquet-events-page">

      {/* Hero Section */}
      <header
        className="relative bg-cover bg-center text-white text-center h-96 flex flex-col justify-center items-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Banquet & Events</h1>
          <p className="text-lg md:text-2xl">
            Celebrate your special moments in elegance and style.
          </p>
        </div>
      </header>

      {/* Events Section */}
      <section className="events-section py-16 px-4 text-center bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-semibold text-red-600 mb-12">
          Our Event Spaces
        </h2>

        <div className="events-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* Event 1 */}
          <div className="event-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={event1Img} alt="Wedding Hall" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-red-500 mb-2">Wedding Hall</h3>
              <p className="text-gray-700 text-sm md:text-base">
                A grand venue perfect for weddings with elegant décor and spacious seating.
              </p>
            </div>
          </div>

          {/* Event 2 */}
          <div className="event-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={event2Img} alt="Corporate Events" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-red-500 mb-2">Corporate Events</h3>
              <p className="text-gray-700 text-sm md:text-base">
                Modern conference halls equipped with AV systems for business meetings.
              </p>
            </div>
          </div>

          {/* Event 3 */}
          <div className="event-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={event3Img} alt="Private Parties" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-red-500 mb-2">Private Parties</h3>
              <p className="text-gray-700 text-sm md:text-base">
                Celebrate birthdays and special occasions with customized arrangements.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default BanquetEvents;
