import React, { useState } from "react";
import "./FollowUs.css";

export default function FollowUs() {
  const [showModal, setShowModal] = useState(false);

  const socialLinks = [
    { 
      name: "Facebook", 
      icon: "🌐", 
      color: "#1877F2", 
      url: "https://www.facebook.com/people/DHIAI/61556274338226/" 
    },
    { 
      name: "Instagram", 
      icon: "📸", 
      color: "#E4405F",
      url: "#" // Placeholder
    },
    { 
      name: "LinkedIn", 
      icon: "💼", 
      color: "#0077B5", 
      url: "https://in.linkedin.com/company/dhidigital" 
    }
  ];

  const handleClick = (social) => {
    if (social.name === "Instagram") {
      setShowModal(true);
    } else {
      window.open(social.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="follow-us">
      <div className="follow-us-container">
        <h3 className="follow-us-title">Follow Our Journey</h3>
        <p className="follow-us-subtitle">Stay connected with the latest updates and insights</p>
        <div className="social-icons">
          {socialLinks.map((social, index) => (
            <button 
              key={index}
              className="social-link"
              style={{ '--social-color': social.color }}
              onClick={() => handleClick(social)}
            >
              <span className="social-icon">{social.icon}</span>
              <span className="social-name">{social.name}</span>
            </button>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Coming Soon!</h2>
            <p>Instagram page will be available shortly. Stay tuned!</p>
            <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
          </div>
        </div>
      )}
    </section>
  );
}
