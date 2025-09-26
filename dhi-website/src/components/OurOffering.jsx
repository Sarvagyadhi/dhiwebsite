import React from 'react';
import './OurOffering.css';

const OurOffering = ({ id }) => {
  const offerings = [
    {
      id: 1,
      title: "Advisory",
      description: "We help our clients to identify business requirements, creation of RFPs, technical evaluation of solutions & bids, business case creation, and managing PMO for our client's projects.",
      icon: "📋"
    },
    {
      id: 2,
      title: "Digital Solution",
      description: "We design & build customized digital applications and also leverage our ready-to-use 'accelerators' across IIoT, Vision Analytics, AI/ML, AR/VR, and Track & Trace domains.",
      icon: "💻"
    },
    {
      id: 3,
      title: "Professional Services",
      description: "We provide systems integration services for IT/OT applications, managed services, staff augmentation, and IT/OT infrastructure set-up for both cloud and on-premises.",
      icon: "🔧"
    }
  ];

  return (
    <section id={id} className="offering-section">
      <div className="container">
        <h2 className="section-title">Our Offering</h2>
        <div className="cards-container">
          {offerings.map((offering, index) => (
            <div 
              key={offering.id} 
              className="offering-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="card-icon">{offering.icon}</div>
              <h3 className="card-title">{offering.title}</h3>
              <p className="card-description">{offering.description}</p>
              <div className="card-hover-effect"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurOffering;