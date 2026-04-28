import React from "react";
import "../styles/service.css";
import { useNavigate } from "react-router-dom";

import pakhalImg from "../assets/images/pakhalaimg.webp";
import roomImg from "../assets/images/hotel-room.jpg";
import banquetImg from "../assets/images/Event-hall.jpeg";
import serviceImg from "../assets/images/roomservice.webp";

const Service = () => {
  const navigate = useNavigate();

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
      <div className="services">
        <h2 className="heading">Our Services</h2>

        <div className="service-cards">
          {services.map((service, index) => (
            <div
              key={index}
              className="card"
              onClick={() => {
                navigate(service.path);
                window.scrollTo(0, 0);
              }}
            >
              <img src={service.img} alt={service.title} />
              <h3 className="card-title">{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/Otherservices")}
          className="btn-home"
        >
          Other Services
        </button>
      </div>
    </div>
  );
};

export default Service;
