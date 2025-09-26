// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import "./OurSolutions.css";

// // Using placeholder images - replace with your actual imports
// const solutions = [
//   {
//     title: "Computer vision analytics",
//     subtitle: "DHI Vision",
//     description: "Converting images into insights! Advanced computer vision solutions that transform visual data into actionable intelligence for your business.",
//     tagline: "See beyond the obvious",
//     img: "/api/placeholder/600/400"
//   },
//   {
//     title: "Industry 4.0 solutions",
//     subtitle: "DHI 4.0",
//     description: "Synchronizing machines, materials & men in action! Smart manufacturing solutions for the modern industrial era.",
//     tagline: "Smart manufacturing redefined",
//     img: "/api/placeholder/600/400"
//   },
//   {
//     title: "IoT solutions",
//     subtitle: "DHI Machine Insights",
//     description: "Converging physical & digital worlds! Comprehensive IoT platforms that connect your assets and unlock new possibilities.",
//     tagline: "Connect everything, achieve anything",
//     img: "/api/placeholder/600/400"
//   },
//   {
//     title: "Track & Trace solutions",
//     subtitle: "DHI Asset Management",
//     description: "Avoid inventory obsolescence & shop floor wastage! Real-time tracking solutions for optimal asset utilization.",
//     tagline: "Track smart, manage better",
//     img: "/api/placeholder/600/400"
//   },
// ];

// export default function OurSolutions() {
//   const [current, setCurrent] = useState(0);

//   const prev = () => {
//     setCurrent((current - 1 + solutions.length) % solutions.length);
//   };

//   const next = () => {
//     setCurrent((current + 1) % solutions.length);
//   };

//   return (
//     <section id="solutions" className="solutions">
//       <h2>Our Solutions</h2>
      
//       <div className="solutions-container">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={current}
//             initial={{ opacity: 0, x: 100 }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: -100 }}
//             transition={{ duration: 0.5 }}
//             className="solution-card"
//           >
//             <div className="solution-image">
//               <img
//                 src={solutions[current].img}
//                 alt={solutions[current].title}
//               />
//             </div>
//             <div className="solution-content">
//               <h3>{solutions[current].subtitle}</h3>
//               <p className="solution-tagline">{solutions[current].tagline}</p>
//               <p className="solution-description">{solutions[current].description}</p>
//             </div>
//           </motion.div>
//         </AnimatePresence>

//         <div className="solutions-nav">
//           <button onClick={prev} className="nav-btn prev">
//             ‹
//           </button>
//           <div className="solutions-dots">
//             {solutions.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrent(index)}
//                 className={`dot ${index === current ? 'active' : ''}`}
//               />
//             ))}
//           </div>
//           <button onClick={next} className="nav-btn next">
//             ›
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import { motion } from "framer-motion";
import "./OurOffices.css";

const offices = [
  {
    city: "New Delhi",
    role: "Headquarters",
    address: "Corporate Headquarters",
    color: "#6b46c1"
  },
  {
    city: "Mumbai",
    role: "West India Office",
    address: "Financial Capital Hub",
    color: "#9f7aea"
  },
  {
    city: "Kolkata",
    role: "East India Office",
    address: "Eastern Region Center",
    color: "#805ad5"
  },
  {
    city: "Pune",
    role: "Technology Hub",
    address: "IT & Innovation Center",
    color: "#6b46c1"
  },
  {
    city: "Bangalore",
    role: "South India Office",
    address: "Tech Innovation Hub",
    color: "#9f7aea"
  }
];

const cardVariants = {
  offscreen: {
    y: 50,
    opacity: 0
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8
    }
  }
};

export default function OurOffices() {
  return (
    <section id="offices" className="offices">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        LOCATIONS
      </motion.h2>
      <div className="offices-grid">
        {offices.map((office, index) => (
          <motion.div 
            key={index} 
            className="office-card"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
            style={{ '--office-color': office.color }}
          >
            <div className="office-header">
              <h3>{office.city}</h3>
              <div className="office-indicator" style={{ backgroundColor: office.color }}></div>
            </div>
            <p className="office-role">{office.role}</p>
            <p className="office-address">{office.address}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}