import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PartnersBar from "./components/PartnersBar";
import Stats from "./components/Stats";
import VisionMission from "./components/VisionMission";
import Team from "./components/Team";
import Brands from "./components/Brands";
import Footer from "./components/Footer";
import EarthAndWine from "./components/EarthAndWine";
import LondonCafe from "./components/LondonCafe";

function HomePage() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <PartnersBar />
      <Stats />
      <VisionMission />
      <Team />
      <Brands />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/earth-and-wine" element={<EarthAndWine />} />
        <Route path="/london-cafe" element={<LondonCafe />} />
        {/* Future pages go here */}
      </Routes>
    </BrowserRouter>
  );
}
