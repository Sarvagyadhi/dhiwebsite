// import React from "react";
// import { motion } from "framer-motion";
// import "./AboutUs.css";

// const aboutData = [
//   "DHI.AI is a digital start-up headquartered in New Delhi, with presence in Mumbai, Kolkata, Pune and Bangalore.",
//   "We serve global clients across retail, banking, insurance, healthcare, manufacturing, and energy & utilities industries.",
//   "We provide expert advisory services, application development, staff augmentation, managed services and analytics as a service.",
//   "We specialize in IoT, Industry 4.0, AI, machine learning, computer vision, track & trace, marketing & branding, and analytics.",
//   "Backed by industry veterans from IBM, SAP, Accenture and Cisco.",
//   "Strategic alliances to deliver comprehensive digital and IoT solutions."
// ];

// const cardVariants = {
//   offscreen: {
//     y: 50,
//     opacity: 0
//   },
//   onscreen: {
//     y: 0,
//     opacity: 1,
//     transition: {
//       type: "spring",
//       bounce: 0.4,
//       duration: 0.8
//     }
//   }
// };

// export default function AboutUs() {
//   return (
//     <section id="about" className="about">
//       <motion.h2 
//         initial={{ opacity: 0, y: -20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: true }}
//       >
//         About Us
//       </motion.h2>
//       <div className="about-grid">
//         {aboutData.map((text, index) => (
//           <motion.div 
//             key={index} 
//             className="about-card"
//             initial="offscreen"
//             whileInView="onscreen"
//             viewport={{ once: true, amount: 0.3 }}
//             variants={cardVariants}
//           >
//             <p>{text}</p>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }
import React from "react";
import { motion } from "framer-motion";
import "./AboutUs.css";

const aboutData = [
  {
    text: "DHI.AI is a digital start-up headquartered in New Delhi, with presence in Mumbai, Kolkata, Pune and Bangalore.",
    icon: "🏢"
  },
  {
    text: "We serve global clients across retail, banking, insurance, healthcare, manufacturing, and energy & utilities industries.",
    icon: "🌍"
  },
  {
    text: "We provide expert advisory services, application development, staff augmentation, managed services and analytics as a service.",
    icon: "💼"
  },
  {
    text: "We specialize in IoT, Industry 4.0, AI, machine learning, computer vision, track & trace, marketing & branding, and analytics.",
    icon: "🚀"
  },
  {
    text: "Backed by industry veterans from IBM, SAP, Accenture and Cisco.",
    icon: "⭐"
  },
  {
    text: "Strategic alliances to deliver comprehensive digital and IoT solutions.",
    icon: "🤝"
  }
];

const cardVariants = {
  offscreen: {
    y: 50,
    opacity: 0,
    scale: 0.9
  },
  onscreen: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8
    }
  }
};

export default function AboutUs() {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Us
        </motion.h2>
        
        <div className="about-grid">
          {aboutData.map((item, index) => (
            <motion.div 
              key={index} 
              className="about-card"
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              <div className="card-icon">{item.icon}</div>
              <div className="card-content">
                <p>{item.text}</p>
              </div>
              <div className="card-glow"></div>
            </motion.div>
          ))}
        </div>
        
        {/* Background decorative elements */}
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
    </section>
  );
}