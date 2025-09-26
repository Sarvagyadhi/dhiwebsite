import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import ChartSection from "./components/ChartSection";
import Services from "./components/Services";
import IBMSection from "./components/IBMSection";
import ContactBar from "./components/ContactBar";
import FollowUs from "./components/FollowUs";
import WorkWithUs from "./components/WorkWithUs";
import OurOffices from "./components/OurOffices";
import OurSolutions from "./components/OurSolution";
import "./App.css";
import Footer from "./components/Footer";
import OurOffering from "./components/OurOffering";
import IndustriesPage from './components/IndustriesPage';
import './components/IndustriesPage.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <AboutUs />
      <OurOffering id="offerings" />
      <OurSolutions id="solutions" />
      <ChartSection />
      <Services />
      <IBMSection />
      <ContactBar id="contact" />
      <OurOffices />
      <IndustriesPage />
      <FollowUs />
      <WorkWithUs />
      <Footer/>
    </div>
  );
}

export default App;