import React, { useState, useEffect, useRef } from 'react';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const IndustriesPage = () => {
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800
  });
  const sectionRef = useRef(null);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Industry data - ensure all properties are defined
  const industries = [
    {
      name: "Oil & Gas",
      icon: "⛽",
      useCases: [
        "Online condition monitoring and predictive maintenance of critical rotary equipment",
        "Online tracking and management of tanker fleet",
        "Vision analytics to detect unsafe acts and intrusions",
        "Online spare parts tracking and utilization analytics"
      ],
      technologies: ["IIOT", "AI/ML", "location", "RFID", "computer vision", "mobility"],
      benefits: [
        "Higher plant uptime & lower maintenance cost",
        "Optimized tanker fleet utilization",
        "Avoidance of obsolescence optimized parts inventory",
        "Enhanced safety of workers and facilities"
      ]
    },
    {
      name: "Transportation & Logistics",
      icon: "🚚",
      useCases: [
        "Fleet tracking, route optimization, anomaly detection",
        "Consignment tracking from source to consumption",
        "Condition monitoring and spares management of fleet",
        "Inventory tracking within stockyards & warehouses"
      ],
      technologies: ["IoT", "telematics", "beacons", "computer vision", "RFID", "AI/ML", "mobility"],
      benefits: [
        "Optimized fleet and accurate delivery predictions",
        "Improved consignment quality",
        "Lower cost of operations",
        "Reduced wastage"
      ]
    },
    {
      name: "Power Generation, Distribution, & Renewables",
      icon: "⚡",
      useCases: [
        "Online condition monitoring of critical plant & machinery in power generation, distribution and renewable energy",
        "Crew and maintenance fleet availability & safety",
        "Vision analytics to detect unsafe acts and intrusions",
        "Online spare parts tracking and utilization analytics"
      ],
      technologies: ["IIOT", "AI/ML", "location", "RFID", "computer vision", "mobility"],
      benefits: [
        "Higher plant uptime & lower maintenance costs",
        "Optimized utilization of crew and maintenance fleet",
        "Faster crisis response management",
        "Avoidance of obsolescence & optimized parts inventory",
        "Enhanced safety of workers and facilities"
      ]
    },
    {
      name: "Manufacturing",
      icon: "🏭",
      useCases: [
        "Online condition monitoring of critical plant & machinery",
        "Predictive & prescriptive maintenance",
        "Vision analytics for quality inspection and worker safety",
        "Energy monitoring & optimization; green energy initiatives",
        "WIP inventory tracking on the shop-floor"
      ],
      technologies: ["IIOT", "AI/ML", "RFID/Beacons", "computer vision", "mobility"],
      benefits: [
        "Higher plant uptime & lower maintenance costs",
        "Enhanced quality control by use of AI/ML",
        "Reduction in energy bills",
        "Reduction of raw material wastage on the shop-floor",
        "Improved worker safety"
      ]
    },
    {
      name: "Healthcare",
      icon: "🏥",
      useCases: [
        "Energy monitoring of critical diagnostic equipment",
        "Online tracking of wheeled/shared diagnostic equipment",
        "Remote health monitoring of patients",
        "Hospital facilities locator app",
        "Patient loyalty programs"
      ],
      technologies: ["IoT", "RFID", "beacons", "mobility", "location", "custom apps", "AI/ML"],
      benefits: [
        "Reduced energy bills",
        "Higher equipment uptime and audit trail for OEM support",
        "Improved patient service from shared diagnostic equipment",
        "Higher patient retention and share of wallet"
      ]
    },
    {
      name: "Banking & Insurance",
      icon: "💰",
      useCases: [
        "Location tracking of leased and repossessed vehicles",
        "Monitoring of expensive leased plant & machinery",
        "Monitoring of ATMs and other remote facilities",
        "Monitoring of in-transit high value insured products"
      ],
      technologies: ["IoT", "location", "computer vision", "Telematics", "AI/ML", "mobility"],
      benefits: [
        "De-risk expensive leased vehicles and equipment payback",
        "Guarantee higher uptime of customer services",
        "De-risk and timely actions for loss of in-transit high-value consignments"
      ]
    },
    {
      name: "Retail & eCommerce",
      icon: "🛒",
      useCases: [
        "Measure footfall and understand customer behavior such as movement patterns & dwell time in aisles",
        "Increase conversion by alerting store associates as required",
        "Measure and improve in-store promotion effectiveness",
        "Detect spills, slips & falls, fridge blind status, etc.",
        "Monitor door opening and condition of in-store machinery",
        "Measure cooling & lighting effectiveness"
      ],
      technologies: ["IoT", "location", "computer vision", "AI/ML", "mobility"],
      benefits: [
        "Lower energy bills",
        "Higher equipment uptime",
        "Enhanced customer insights, service levels and satisfaction",
        "Higher sales and profits"
      ]
    }
  ];

  // Chart data - ensure all properties are defined with fallbacks
  const benefitsChartData = {
    labels: ['Cost Reduction', 'Efficiency', 'Uptime', 'Safety'],
    datasets: [
      {
        label: 'Impact Level (%)',
        data: [85, 90, 88, 92],
        backgroundColor: [
          'rgba(106, 76, 147, 0.8)',
          'rgba(147, 112, 219, 0.8)',
          'rgba(186, 85, 211, 0.8)',
          'rgba(153, 50, 204, 0.8)'
        ],
        borderColor: [
          'rgba(106, 76, 147, 1)',
          'rgba(147, 112, 219, 1)',
          'rgba(186, 85, 211, 1)',
          'rgba(153, 50, 204, 1)'
        ],
        borderWidth: 2,
      },
    ],
  };

  const techChartData = {
    labels: ['IoT/IIOT', 'AI/ML', 'Computer Vision', 'RFID', 'Location', 'Mobility'],
    datasets: [
      {
        label: 'Usage Frequency (%)',
        data: [95, 90, 85, 80, 75, 70],
        backgroundColor: [
          'rgba(106, 76, 147, 0.7)',
          'rgba(147, 112, 219, 0.7)',
          'rgba(186, 85, 211, 0.7)',
          'rgba(153, 50, 204, 0.7)',
          'rgba(123, 92, 175, 0.7)',
          'rgba(139, 102, 194, 0.7)'
        ],
        borderColor: [
          'rgba(106, 76, 147, 1)',
          'rgba(147, 112, 219, 1)',
          'rgba(186, 85, 211, 1)',
          'rgba(153, 50, 204, 1)',
          'rgba(123, 92, 175, 1)',
          'rgba(139, 102, 194, 1)'
        ],
        borderWidth: 2,
      },
    ],
  };

  const trendChartData = {
    labels: ['2019', '2020', '2021', '2022', '2023'],
    datasets: [
      {
        label: 'Industry Adoption Rate (%)',
        data: [25, 40, 60, 75, 90],
        fill: true,
        backgroundColor: 'rgba(147, 112, 219, 0.2)',
        borderColor: 'rgba(147, 112, 219, 1)',
        tension: 0.4,
        pointBackgroundColor: 'rgba(106, 76, 147, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
      },
    ],
  };

  // Safe chart options function
  const getChartOptions = () => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: windowSize.width < 768 ? 'bottom' : 'top',
        labels: {
          color: '#4A235A',
          font: {
            size: windowSize.width < 768 ? 10 : 12,
            weight: '600'
          },
          padding: windowSize.width < 768 ? 10 : 15
        }
      },
      title: {
        display: true,
        color: '#4A235A',
        font: {
          size: windowSize.width < 768 ? 14 : 16,
          weight: 'bold'
        },
        padding: windowSize.width < 768 ? 10 : 20
      },
    },
    scales: windowSize.width < 768 ? {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: '#6C3483',
          font: { size: 9 }
        },
        grid: {
          color: 'rgba(106, 76, 147, 0.1)'
        }
      },
      x: {
        ticks: {
          color: '#6C3483',
          font: { size: 9 },
          maxRotation: 45
        },
        grid: {
          color: 'rgba(106, 76, 147, 0.1)'
        }
      }
    } : {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: '#6C3483',
          font: { size: 11 }
        },
        grid: {
          color: 'rgba(106, 76, 147, 0.1)'
        }
      },
      x: {
        ticks: {
          color: '#6C3483',
          font: { size: 11 }
        },
        grid: {
          color: 'rgba(106, 76, 147, 0.1)'
        }
      }
    }
  });

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Safe rendering of charts with fallbacks
  const renderChart = (ChartComponent, data, options) => {
    if (!data || !data.datasets || !Array.isArray(data.datasets)) {
      return <div className="chart-error">Chart data not available</div>;
    }
    
    return <ChartComponent data={data} options={options} />;
  };

  return (
    <div className="industries-page">
      {/* Hero Section */}
      <div className="industries-hero">
        <div className="hero-content">
          <h1 className="slide-in-left">Industry Solutions</h1>
          <p className="slide-in-right">Transforming businesses with cutting-edge AI and IoT technologies across multiple sectors</p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">7</span>
              <span className="stat-label">Industries</span>
            </div>
            <div className="stat">
              <span className="stat-number">25+</span>
              <span className="stat-label">Use Cases</span>
            </div>
            <div className="stat">
              <span className="stat-number">95%</span>
              <span className="stat-label">Success Rate</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="industries-container" ref={sectionRef}>
        <div className="section-title">
          <h2>Our Industry Expertise</h2>
          <p>Select an industry to explore our solutions</p>
        </div>

        <div className="industries-nav">
          {industries.map((industry, index) => (
            <button
              key={index}
              className={`industry-tab ${activeIndustry === index ? 'active' : ''} ${isVisible ? 'fade-in' : ''}`}
              onClick={() => setActiveIndustry(index)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="tab-icon">{industry.icon}</span>
              <span className="tab-text">{industry.name}</span>
            </button>
          ))}
        </div>

        <div className="industry-content">
          {industries.map((industry, index) => (
            <div
              key={index}
              className={`industry-details ${activeIndustry === index ? 'active' : ''} ${isVisible ? 'slide-in-up' : ''}`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="industry-header">
                <span className="industry-icon">{industry.icon}</span>
                <h2>{industry.name}</h2>
              </div>
              
              <div className="industry-grid">
                <div className="industry-section">
                  <h3>Use Cases</h3>
                  <ul>
                    {industry.useCases?.map((useCase, i) => (
                      <li key={i}>{useCase}</li>
                    )) || <li>No use cases available</li>}
                  </ul>
                </div>
                
                <div className="industry-section">
                  <h3>Technologies Used</h3>
                  <div className="tech-tags">
                    {industry.technologies?.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    )) || <span className="tech-tag">No technologies listed</span>}
                  </div>
                </div>
                
                <div className="industry-section">
                  <h3>Benefits Derived</h3>
                  <ul>
                    {industry.benefits?.map((benefit, i) => (
                      <li key={i}>{benefit}</li>
                    )) || <li>No benefits listed</li>}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`charts-section ${isVisible ? 'fade-in' : ''}`}>
          <div className="section-title">
            <h2>Industry Impact Metrics</h2>
            <p>Quantifying the value delivered across industries</p>
          </div>
          <div className="charts-grid">
            <div className="chart-container">
              <h3>Benefits Impact</h3>
              <div className="chart-wrapper">
                {renderChart(Bar, benefitsChartData, getChartOptions())}
              </div>
            </div>
            <div className="chart-container">
              <h3>Technology Adoption</h3>
              <div className="chart-wrapper">
                {renderChart(Doughnut, techChartData, getChartOptions())}
              </div>
            </div>
            <div className="chart-container">
              <h3>Adoption Trends</h3>
              <div className="chart-wrapper">
                {renderChart(Line, trendChartData, getChartOptions())}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustriesPage;