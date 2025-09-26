// components/Logo.jsx
import React from "react";

const Logo = ({ size = "medium", className = "" }) => {
  const sizes = {
    small: { width: 120, height: 40 },
    medium: { width: 150, height: 50 },
    large: { width: 200, height: 60 }
  };

  const { width, height } = sizes[size];

  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 150 50" 
      className={`dhi-plus-logo ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* DHI+ Logo with modern design */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        
        <linearGradient id="plusGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      
      {/* DHI Text */}
      <text 
        x="0" 
        y="35" 
        fontFamily="'Inter', sans-serif" 
        fontSize="32" 
        fontWeight="700" 
        fill="url(#logoGradient)"
        className="logo-text"
      >
        DHI
      </text>
      
      {/* Plus Symbol */}
      <g transform="translate(75 15)">
        <rect x="0" y="0" width="20" height="20" rx="4" fill="url(#plusGradient)"/>
        <path 
          d="M10 5v10M5 10h10" 
          stroke="#ffffff" 
          strokeWidth="2" 
          strokeLinecap="round"
        />
      </g>
      
      {/* AI Text */}
      <text 
        x="100" 
        y="35" 
        fontFamily="'Inter', sans-serif" 
        fontSize="32" 
        fontWeight="700" 
        fill="url(#logoGradient)"
        className="logo-text"
      >
        AI
      </text>
    </svg>
  );
};

export default Logo;