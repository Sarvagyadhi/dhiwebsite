// import React from "react";
// import { Bar } from "react-chartjs-2";
// import { 
//   Chart as ChartJS, 
//   Title, 
//   Tooltip, 
//   Legend, 
//   BarElement, 
//   CategoryScale, 
//   LinearScale 
// } from "chart.js";
// import "./ChartSection.css";

// ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

// export default function ChartSection() {
//   const data = {
//     labels: ["Retail", "Banking", "Insurance", "Healthcare", "Manufacturing", "Energy & Utilities"],
//     datasets: [
//       {
//         label: "Clients Served",
//         data: [24, 18, 12, 16, 22, 14],
//         backgroundColor: [
//           'rgba(159, 122, 234, 0.8)',
//           'rgba(139, 102, 214, 0.8)',
//           'rgba(119, 82, 194, 0.8)',
//           'rgba(107, 70, 193, 0.8)',
//           'rgba(95, 58, 172, 0.8)',
//           'rgba(83, 46, 151, 0.8)'
//         ],
//         borderColor: [
//           'rgb(159, 122, 234)',
//           'rgb(139, 102, 214)',
//           'rgb(119, 82, 194)',
//           'rgb(107, 70, 193)',
//           'rgb(95, 58, 172)',
//           'rgb(83, 46, 151)'
//         ],
//         borderWidth: 2,
//         borderRadius: 8,
//         borderSkipped: false,
//       }
//     ]
//   };

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'top',
//         labels: {
//           font: {
//             size: 14,
//             family: "'Inter', sans-serif"
//           },
//           color: '#6b46c1'
//         }
//       },
//       title: {
//         display: true,
//         text: 'INDUSTRIES WE SERVE',
//         font: {
//           size: 40,
//           family: "'Inter', sans-serif",
//           weight: 'bold'
//         },
//         color: '#1f1f20ff',
//         padding: 20
//       }
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         grid: {
//           color: 'rgba(107, 70, 193, 0.1)'
//         },
//         ticks: {
//           font: {
//             family: "'Inter', sans-serif"
//           },
//           color: '#6b46c1'
//         }
//       },
//       x: {
//         grid: {
//           display: false
//         },
//         ticks: {
//           font: {
//             family: "'Inter', sans-serif",
//             size: 12
//           },
//           color: '#6b46c1'
//         }
//       }
//     },
//     animation: {
//       duration: 2000,
//       easing: 'easeOutQuart'
//     }
//   };

//   return (
//     <section id="industries" className="chart-section">
//       <div className="chart-container">
//         <Bar data={data} options={options} />
//       </div>
//     </section>
//   );
// }


import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import { 
  Chart as ChartJS, 
  Title, 
  Tooltip, 
  Legend, 
  BarElement, 
  CategoryScale, 
  LinearScale 
} from "chart.js";
import "./ChartSection.css";

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

export default function ChartSection() {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Ensure data is always defined
  const data = {
    labels: ["Retail", "Banking", "Insurance", "Healthcare", "Manufacturing", "Energy & Utilities"],
    datasets: [
      {
        label: "Clients Served",
        data: [24, 18, 12, 16, 22, 14],
        backgroundColor: [
          'rgba(159, 122, 234, 0.8)',
          'rgba(139, 102, 214, 0.8)',
          'rgba(119, 82, 194, 0.8)',
          'rgba(107, 70, 193, 0.8)',
          'rgba(95, 58, 172, 0.8)',
          'rgba(83, 46, 151, 0.8)'
        ],
        borderColor: [
          'rgb(159, 122, 234)',
          'rgb(139, 102, 214)',
          'rgb(119, 82, 194)',
          'rgb(107, 70, 193)',
          'rgb(95, 58, 172)',
          'rgb(83, 46, 151)'
        ],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: windowWidth < 768 ? 12 : 14,
            family: "'Inter', sans-serif"
          },
          color: '#6b46c1',
          padding: 20
        }
      },
      title: {
        display: true,
        text: 'INDUSTRIES WE SERVE',
        font: {
          size: windowWidth < 768 ? 24 : windowWidth < 1024 ? 32 : 40,
          family: "'Inter', sans-serif",
          weight: 'bold'
        },
        color: '#1f1f20ff',
        padding: windowWidth < 768 ? 10 : 20
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(107, 70, 193, 0.1)'
        },
        ticks: {
          font: {
            family: "'Inter', sans-serif",
            size: windowWidth < 768 ? 10 : 12
          },
          color: '#6b46c1',
          padding: 10
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            family: "'Inter', sans-serif",
            size: windowWidth < 768 ? 10 : 12
          },
          color: '#6b46c1',
          maxRotation: windowWidth < 768 ? 45 : 0,
          padding: windowWidth < 768 ? 5 : 10
        }
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeOutQuart'
    }
  };

  return (
    <section id="industries" className="chart-section">
      <div className="chart-container">
        <div className="chart-wrapper">
          <Bar data={data} options={options} />
        </div>
      </div>
    </section>
  );
}