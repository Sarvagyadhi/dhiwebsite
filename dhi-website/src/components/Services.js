import React from "react";
import "./Services.css";

export default function Services() {
  const services = [
    {
      icon: "🤖",
      title: "Native and immersive solutions with AI",
      description: "Custom AI solutions tailored to your specific business needs and challenges"
    },
    {
      icon: "☁️",
      title: "Border-less cloud development & hosting",
      description: "Seamless cloud solutions that transcend geographical boundaries"
    },
    {
      icon: "💡",
      title: "Consulting-led approach to problem solving",
      description: "Strategic consulting that puts your business objectives first"
    },
    {
      icon: "🌍",
      title: "Successful IoT implementations globally",
      description: "Proven IoT solutions deployed across diverse industries worldwide"
    },
    {
      icon: "🚀",
      title: "Enabling success through AI and digital strategy",
      description: "Comprehensive digital transformation strategies powered by AI"
    }
  ];

  return (
    <section className="services">
      <div className="services-container">
        <h2 className="services-title">Services</h2>
        <p className="services-subtitle">
          Delivering excellence through innovative technology solutions
        </p>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}