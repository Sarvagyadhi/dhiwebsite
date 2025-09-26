import React from "react";
import "./ContactBar.css";

export default function ContactBar({ id }) {
  const handleEmailClick = () => {
    const subject = "Business Inquiry - DHI Digital Solutions";
    const body = "Hello DHI Team,\n\nI am interested in your services and would like to discuss...";
    window.location.href = `mailto:sales@dhi-digital.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id={id} className="contact-bar">
      <div className="contact-content">
        <p>Ready to transform your business? Write to us:</p>
        <button onClick={handleEmailClick} className="contact-email">
          sales@dhi-digital.com
        </button>
      </div>
    </section>
  );
}