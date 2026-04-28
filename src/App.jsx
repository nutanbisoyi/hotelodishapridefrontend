import React from "react";
import "./index.css";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import Food from "./pages/Food";
import LuxuryRooms from "./pages/LuxuryRooms";
import BanquetEvents from "./pages/BanquetEvents";
import RoomService from "./pages/RoomService";
import OtherServices from "./pages/OtherServices";
import TravelForm from "./pages/TravelForm";
import Login from "./pages/Login";
import About from "./pages/About";
import Service from "./pages/Service";
import Contact from "./pages/Contact";

function AppContent() {
  const location = useLocation();
  const hideFooter = location.pathname === "/login";

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/food" element={<Food />} />
        <Route path="/luxuryrooms" element={<LuxuryRooms />} />
        <Route path="/BanquetEvents" element={<BanquetEvents />} />
        <Route path="/RoomService" element={<RoomService />} />
        <Route path="/Otherservices" element={<OtherServices />} />
        <Route path="/Travelform" element={<TravelForm />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      {!hideFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
