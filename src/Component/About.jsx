// import React from 'react';
import "./about.css";
import Home2 from './Home2';

import hop3rdimg from './hop3rdimg.jpeg';
import odiathali from './Odiathali.jpg';
import merraigeparty from './merraigeparty.png';
import RoomService from './roomservice.webp';

import foodVideo from './Food-video.mp4';
import roomVideo from './Room-video.mp4';
import eventVideo from './Event-video.mp4';
import tourismVideo from './Tourism-video.mp4';


const About = () => {
  return (
    <div>
      <Home2 />

      <div className="about-container">

        {/* About Section */}
        <section className="about-text">
          <h1>About Us</h1>
          <p>
            Welcome to our hotel, where tradition meets taste and every meal tells a story of Odisha’s rich culinary heritage.
            <br /><br />
            We proudly serve authentic Odisha traditional food, prepared using age-old recipes passed down through generations.
            From the comforting flavors of Dalma and Santula to the irresistible sweetness of Chuda Mix and Chhena Poda,
            every dish reflects the culture, simplicity, and soul of Odisha.
            <br /><br />
            Our chefs carefully select fresh, locally sourced ingredients and cook with traditional methods to preserve
            the original taste and nutrition. We believe food should not only satisfy hunger but also connect you to the roots of our land.
            <br /><br />
            At our hotel, we offer a warm and welcoming atmosphere, where guests can enjoy delicious food, comfortable hospitality,
            and the true essence of Odia culture.
            <br /><br />
            Come, experience the true taste of Odisha, served with love.
          </p>
        </section>

        {/* Gallery Section */}
        <section className="photos-section">
          <h2>Our Gallery</h2>

          <div className="photos-grid">
            <img src={hop3rdimg} alt="Our Building" />
            <img src={odiathali} alt="Odia Thali" />
            <img src={merraigeparty} alt="Marriage Party" />
            <img src="https://img-cdn.publive.online/fit-in/1200x675/odishatv/media/post_attachments/uploadimage/library/16_9/16_9_0/odisha-tourism_1627020036.jpg" alt="Traveling" />
            <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/fd/d0/eb/hotel-la.jpg" alt="Luxury Room" />
            <img src="https://www.lemontreehotels.com/uploads/hotelevent/29_Jun_2023_01_21_32Facilities%20Banquet%20Hall%203.jpg" alt="Banquet Hall" />
            <img src={RoomService} alt="RoomService" />
          </div>
        </section>

        {/* Videos Section */}
        <section className="videos-section">
          <h2>Our Videos</h2>

          <div className="videos-grid">
            <video controls className="video-item">
              <source src={foodVideo} type="video/mp4" />
            </video>

            <video controls className="video-item">
              <source src={roomVideo} type="video/mp4" />
            </video>

            <video controls className="video-item">
              <source src={eventVideo} type="video/mp4" />
            </video>

            <video controls className="video-item">
              <source src={tourismVideo} type="video/mp4" />
            </video>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;