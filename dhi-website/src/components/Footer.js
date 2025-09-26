import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Main Footer Section */}
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-main">DHI</span>
              <span className="logo-ai">.AI</span>
            </div>
            <p className="footer-tagline">
              Trusted advisors in your digital transformation journey!
            </p>
            <div className="copyright">
              Copyright © 2025 DHLAI. All rights reserved.
            </div>
          </div>
          
          <div className="footer-links-grid">
            {/* Quick Links */}
            <div className="link-group">
              <h4>Quick Links</h4>
              <a href="#about">About Us</a>
              <a href="#offerings">Offerings</a>
              {/* <a href="#capabilities">Capabilities</a> */}
              <a href="#solutions">Solutions</a>
              <a href="#industries">Industries</a>
              {/* <a href="#why-dhlai">Why DHLAI</a> */}
              <a href="#contact">Contact Us</a>
            </div>
            
            {/* Our Offices */}
            <div className="link-group">
              <h4>Our Offices</h4>
              <div className="office-info">
                <h5>Headquarters</h5>
                <p>Delhi</p>
                
                <h5>Sales Offices</h5>
                <p>Delhi, Mumbai, Kolkata, Pune, Bangalore</p>
                
                <h5>Development Centres</h5>
                <p>Pune, Bangalore</p>
              </div>
            </div>
            
            {/* Connect With Us */}
            <div className="link-group">
              <h4>Connect With Us</h4>
              <a href="mailto:sales@dhi-digital.com" className="contact-link">
                📧 sales@dhi-digital.com
              </a>
              <a 
                href="https://in.linkedin.com/company/dhidigital" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact-link"
              >
                💼 LinkedIn
              </a>
              {/* <a href="#twitter" className="contact-link">
                🐦 Twitter
              </a> */}
            </div>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-links">
            <a href="#about">About Us</a>
            <a href="#offerings">Offerings</a>
            {/* <a href="#capabilities">Capabilities</a> */}
            <a href="#solutions">Solutions</a>
            <a href="#industries">Industries</a>
            {/* <a href="#why-dhlai">Why DHLAI</a> */}
            <a href="#contact">Contact Us</a>
          </div>
          
          <div className="footer-credits">
            <span>DHLAI</span>
            <span>•</span>
            <span>Transforming Digital Futures</span>
          </div>
        </div>
      </div>
    </footer>
  );
}