import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Random from "./pages/Random";
import Reset from "./pages/Reset";
import NotFound from "./pages/NotFound";
import { generateHotel } from "./data/hotelData";

export default function App() {
  const [hotel, setHotel] = useState(generateHotel());

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home hotel={hotel} />} />
        <Route path="/booking" element={<Booking hotel={hotel} setHotel={setHotel} />} />
        <Route path="/random" element={<Random hotel={hotel} setHotel={setHotel} />} />
        <Route path="/reset" element={<Reset setHotel={setHotel} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
