import React from 'react';
import odiathaliImg from '../assets/images/Odiathali.jpg';
import pakhalaImg from '../assets/images/pakhalaimg.webp';
import chennaImg from '../assets/images/chhenapoda.webp';
import heroImg from '../assets/images/hop1stimg.jpeg';

const OdishaFood = () => {
  return (
    <div className="odisha-food-page">

      {/* Hero Section */}
      <header
        className="relative bg-cover bg-center text-white text-center h-96 flex flex-col justify-center items-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Odisha's Traditional Cuisine</h1>
          <p className="text-lg md:text-2xl">Experience authentic flavors from the heart of Odisha.</p>
        </div>
      </header>

      {/* Popular Dishes Section */}
      <section className="dishes-section py-16 px-4 text-center bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-semibold text-orange-600 mb-12">Popular Dishes</h2>
        <div className="dishes-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* Dish 1 */}
          <div className="dish-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={odiathaliImg} alt="Dalma" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">Odia Thali</h3>
              <p className="text-gray-700 text-sm md:text-base">A wholesome mix of lentils and vegetables, seasoned with traditional spices.</p>
            </div>
          </div>

          {/* Dish 2 */}
          <div className="dish-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={pakhalaImg} alt="Pakhala Bhata" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">Pakhala Bhata</h3>
              <p className="text-gray-700 text-sm md:text-base">Fermented rice served with curd, fried vegetables, and seasonal greens – perfect for summer.</p>
            </div>
          </div>

          {/* Dish 3 */}
          <div className="dish-card bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={chennaImg} alt="Chhena Poda" className="w-full h-56 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">Chhena Poda</h3>
              <p className="text-gray-700 text-sm md:text-base">A baked dessert made with fresh chhena (cottage cheese), sugar, and cardamom.</p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default OdishaFood;
