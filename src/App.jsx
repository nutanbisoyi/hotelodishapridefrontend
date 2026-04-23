import React from 'react';
import "./index.css";
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import About from "./Component/About";
import Service from "./Component/Service";
import Contact from "./Component/Contact";
import Pagenotfound from './Component/Pagenotfound';
import Home2 from './Component/Home2';
import Food from './Component/food';   // ✅ Capital F
import Luxuryrooms from './Component/luxuryrooms';
import BanquetEvents from './Component/BanquetEvents';
import RoomService from './Component/RoomService';
import Otherservices from './Component/Otherservices';
import Travelform from './Component/Travelform';
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home2 />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/food" element={<Food />} />   {/* ✅ Capital F */}
        <Route path="/luxuryrooms" element={<Luxuryrooms />} />
        <Route path="/BanquetEvents" element={<BanquetEvents />} />
        <Route path="/RoomService" element={<RoomService />} />
        <Route path="/Otherservices" element={<Otherservices />} />
        <Route path="/Travelform" element={<Travelform />} />
        <Route path="*" element={<Pagenotfound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;