// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import "./OurSolution.css";

// // Import your images
// import visionImage from "../assets/solutions/computer-vision.png";
// import industry40Image from "../assets/solutions/industry4.png";
// import iotImage from "../assets/solutions/iot.png";
// import assetImage from "../assets/solutions/track-trace.png";





// const solutions = [
//   {
//     title: "Computer vision analytics",
//     subtitle: "DHI Vision",
//     description: "DHI Vision is built using computer vision technology and leverages AI/ML algorithms to derive insights from images captured by cameras. Use cases range from surveillance of industrial, commercial or residential facilities for detection of unwanted intrusions or unsafe acts, to manufacturing lines for detection of anomalies and quality control.",
//     tagline: "Converting images into insights!",
//     image: visionImage,
//     icon: "👁️"
//   },
//   {
//     title: "Industry 4.0 solutions",
//     subtitle: "DHI 4.0",
//     description:"DHI 4.0 is designed to bridge the process & technology gap between men, machines and materials on the shop floor or any remote work site such as mines or solar & wind power plants. It leverages cutting edge technologies such as IIOT, AI/ML, Computer vision, RFID, Beacons, Device management and partner solutions from IBM Watson, Cisco, Probus to solve complex industry 4.0 challenges.",
//     tagline: "Synchronizing machines, materials & men in action!",
//     image: industry40Image,
//     icon: "🏭"
//   },
//   {
//     title: "IoT solutions",
//     subtitle: "DHI Machine Insights",
//     description: "DHI Machine Insights is designed to extract data from legacy or intelligent machines by interfacing to external purpose-fit sensors or in-built PLC or SCADA systems to monitor industrial or consumer products and provide insights on their utilization, productivity and safety aspects. Use cases range from online condition monitoring.",
//     tagline: "Converging physical & digital worlds!",
//     image: iotImage,
//     icon: "🌐"
//   },
//   {
//     title: "Track & Trace solutions",
//     subtitle: "DHI Asset Management",
//     description: "DHI Asset Management is designed to solve complex last mile track & trace issues of inbound components and raw materials in stockyards and warehouses, WIP inventory in shop floors and outbound finished goods inventory to the last leg of the tertiary sales points. Use cases range from location tracking and pick list generation for components of large industrial equipment.",
//     tagline: "Avoid inventory obsolescence & shop floor wastage!",
//     image: assetImage,
//     icon: "📊"
//   },
// ];

// export default function OurSolutions() {
//   const [activeSolution, setActiveSolution] = useState(0);
//   const [expandedCards, setExpandedCards] = useState({});

//   const toggleCardExpansion = (index) => {
//     setExpandedCards(prev => ({
//       ...prev,
//       [index]: !prev[index]
//     }));
//   };

//   return (
//     <section id="solutions" className="solutions">
//       <div className="container">
//         <motion.h2 
//           className="section-title"
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           Solutions
//         </motion.h2>
        
//         {/* Mobile Carousel */}
//         <div className="solutions-carousel mobile-only">
//           <div className="carousel-card">
//             <div className="carousel-image-container">
//               <img src={solutions[activeSolution].image} alt={solutions[activeSolution].title} />
//             </div>
//             <div className="carousel-content">
//               <h3>{solutions[activeSolution].subtitle}</h3>
//               <p className="solution-tagline">{solutions[activeSolution].tagline}</p>
//               <p className="solution-description">{solutions[activeSolution].description}</p>
//             </div>
//             <div className="carousel-nav">
//               <button 
//                 className="nav-btn prev"
//                 onClick={() => setActiveSolution((activeSolution - 1 + solutions.length) % solutions.length)}
//               >
//                 ‹
//               </button>
//               <div className="carousel-dots">
//                 {solutions.map((_, index) => (
//                   <button
//                     key={index}
//                     className={`dot ${index === activeSolution ? 'active' : ''}`}
//                     onClick={() => setActiveSolution(index)}
//                   />
//                 ))}
//               </div>
//               <button 
//                 className="nav-btn next"
//                 onClick={() => setActiveSolution((activeSolution + 1) % solutions.length)}
//               >
//                 ›
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Desktop Grid */}
//         <div className="solutions-grid desktop-only">
//           {solutions.map((solution, index) => (
//             <motion.div
//               key={index}
//               className={`solution-card ${expandedCards[index] ? 'expanded' : ''}`}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               whileHover={{ y: -5 }}
//             >
//               <div className="solution-card-wrapper">
//                 <div className="solution-image-container">
//                   <img src={solution.image} alt={solution.title} />
//                 </div>
//                 <div className="solution-content">
//                   <div className="solution-header">
//                     <h3>{solution.subtitle}</h3>
//                     <p className="solution-tagline">{solution.tagline}</p>
//                   </div>
                  
//                   <div className="solution-description-container">
//                     <p className="solution-description">
//                       {solution.description}
//                     </p>
//                   </div>
                  
//                   <button 
//                     className="read-more-btn"
//                     onClick={() => toggleCardExpansion(index)}
//                   >
//                     {expandedCards[index] ? 'Read Less' : 'Read More'}
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./OurSolution.css";

// Import your images
import visionImage from "../assets/solutions/computer-vision.png";
import industry40Image from "../assets/solutions/industry4.png";
import iotImage from "../assets/solutions/iot.png";
import assetImage from "../assets/solutions/track-trace.png";

const solutions = [
  {
    title: "Computer vision analytics",
    subtitle: "DHI Vision",
    description: "DHI Vision is built using computer vision technology and leverages AI/ML algorithms to derive insights from images captured by cameras. Use cases range from surveillance of industrial, commercial or residential facilities for detection of unwanted intrusions or unsafe acts, to manufacturing lines for detection of anomalies and quality control.",
    tagline: "Converting images into insights!",
    image: visionImage,
    icon: "👁️"
  },
  {
    title: "Industry 4.0 solutions",
    subtitle: "DHI 4.0",
    description:"DHI 4.0 is designed to bridge the process & technology gap between men, machines and materials on the shop floor or any remote work site such as mines or solar & wind power plants. It leverages cutting edge technologies such as IIOT, AI/ML, Computer vision, RFID, Beacons, Device management and partner solutions from IBM Watson, Cisco, Probus to solve complex industry 4.0 challenges.",
    tagline: "Synchronizing machines, materials & men in action!",
    image: industry40Image,
    icon: "🏭"
  },
  {
    title: "IoT solutions",
    subtitle: "DHI Machine Insights",
    description: "DHI Machine Insights is designed to extract data from legacy or intelligent machines by interfacing to external purpose-fit sensors or in-built PLC or SCADA systems to monitor industrial or consumer products and provide insights on their utilization, productivity and safety aspects. Use cases range from online condition monitoring.",
    tagline: "Converging physical & digital worlds!",
    image: iotImage,
    icon: "🌐"
  },
  {
    title: "Track & Trace solutions",
    subtitle: "DHI Asset Management",
    description: "DHI Asset Management is designed to solve complex last mile track & trace issues of inbound components and raw materials in stockyards and warehouses, WIP inventory in shop floors and outbound finished goods inventory to the last leg of the tertiary sales points. Use cases range from location tracking and pick list generation for components of large industrial equipment.",
    tagline: "Avoid inventory obsolescence & shop floor wastage!",
    image: assetImage,
    icon: "📊"
  },
];

export default function OurSolutions() {
  // State controlling the animated carousel
  const [activeSolution, setActiveSolution] = useState(0);
  const [direction, setDirection] = useState(0);
  // State controlling dot clicks without animation
  const [dotSolution, setDotSolution] = useState(0);
  
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCardExpansion = (index) => {
    setExpandedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // Navigation buttons
  const handleNext = () => {
    setDirection(1);
    setActiveSolution((prev) => (prev + 1) % solutions.length);
    setDotSolution((prev) => (prev + 1) % solutions.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveSolution((prev) => (prev - 1 + solutions.length) % solutions.length);
    setDotSolution((prev) => (prev - 1 + solutions.length) % solutions.length);
  };

  // Dot click — instantly change content without animation
  const handleDotClick = (index) => {
    setDotSolution(index);
  };

  return (
    <section id="solutions" className="solutions">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Solutions
        </motion.h2>
        
        {/* Mobile Carousel */}
        <div className="solutions-carousel mobile-only">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={activeSolution} // only animates on prev/next
              className="carousel-card"
              initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="carousel-image-container">
                <img src={solutions[dotSolution].image} alt={solutions[dotSolution].title} />
              </div>
              <div className="carousel-content">
                <h3>{solutions[dotSolution].subtitle}</h3>
                <p className="solution-tagline">{solutions[dotSolution].tagline}</p>
                <p className="solution-description">{solutions[dotSolution].description}</p>
              </div>
              <div className="carousel-nav">
                <button className="nav-btn prev" onClick={handlePrev}>‹</button>
                <div className="carousel-dots">
                  {solutions.map((_, index) => (
                    <button
                      key={index}
                      className={`dot ${index === dotSolution ? 'active' : ''}`}
                      onClick={() => handleDotClick(index)}
                    />
                  ))}
                </div>
                <button className="nav-btn next" onClick={handleNext}>›</button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop Grid */}
        <div className="solutions-grid desktop-only">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              className={`solution-card ${expandedCards[index] ? 'expanded' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="solution-card-wrapper">
                <div className="solution-image-container">
                  <img src={solution.image} alt={solution.title} />
                </div>
                <div className="solution-content">
                  <div className="solution-header">
                    <h3>{solution.subtitle}</h3>
                    <p className="solution-tagline">{solution.tagline}</p>
                  </div>
                  
                  <div className="solution-description-container">
                    <p className="solution-description">
                      {solution.description}
                    </p>
                  </div>
                  
                  <button 
                    className="read-more-btn"
                    onClick={() => toggleCardExpansion(index)}
                  >
                    {expandedCards[index] ? 'Read Less' : 'Read More'}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
