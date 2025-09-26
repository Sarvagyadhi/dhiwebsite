import React from "react";
import "./Hero.css";

export default function Hero() {
  const handleGetInTouch = () => {
    window.location.href = "mailto:sales@dhi-digital.com?subject=Business Inquiry&body=Hello DHI Team, I would like to get in touch regarding...";
  };

  const handleLearnMore = () => {
    const section = document.getElementById("industries");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-gradient"></div>
      </div>
      <div className="hero-content">
        <div className="hero-badge">
          <span>Innovating Since 2015</span>
        </div>
        <h1 className="hero-title">
          Trusted Advisors in Your 
          <span className="hero-highlight"> Digital Transformation Journey!</span> 
        </h1>
        <p className="hero-subtitle">
          Empowering businesses with cutting-edge AI solutions and strategic digital consulting 
          to drive innovation and growth in the modern era.
        </p>
        <div className="hero-buttons">
          {/* Fixed mailto link */}
          <button className="btn-primary" onClick={handleGetInTouch}>
            Get In Touch
          </button>
          
          <button className="btn-secondary" onClick={handleLearnMore}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}