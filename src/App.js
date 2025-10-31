import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ServicesSection from "./components/ServicesSection";
import PortfolioSection from "./components/PortfolioSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home/>
      <AboutSection/>
      <ServicesSection />
      <PortfolioSection />  
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
