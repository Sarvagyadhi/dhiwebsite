import React, { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (link) => {
    setActiveLink(link);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-container">
        <div className="logo">
          <span className="logo-main">DHI</span>
          <span className="logo-ai">.AI</span>
        </div>
        
        <ul className={`nav-menu ${isMobileMenuOpen ? "nav-menu-active" : ""}`}>
          {[
            { href: "#about", text: "About Us" },
            { href: "#offerings", text: "Our Offering" },
            { href: "#solutions", text: "Our Solution" },
            { href: "#industries", text: "Industries" },
            { href: "#contact", text: "Contact Us" }
          ].map((item) => (
            <li key={item.href}>
              <a 
                href={item.href} 
                className={activeLink === item.href ? "active" : ""}
                onClick={() => handleLinkClick(item.href)}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>

        <div 
          className={`hamburger ${isMobileMenuOpen ? "hamburger-active" : ""}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}
