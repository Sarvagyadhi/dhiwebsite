import React from "react";
import "./WorkWithUs.css";

export default function WorkWithUs() {
  const handleJoinOurTeam = () => {
    const subject = "Career Opportunity - Joining DHI Team";
    const body = `Hello DHI HR Team,

I am interested in career opportunities at DHI Digital Solutions.

Name: 
Position Interested In:
Brief Introduction:

Looking forward to hearing from you.

Best regards,
[Your Name]`;
    
    window.location.href = `mailto:sales@dhi-digital.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="work-with-us">
      <div className="work-container">
        <div className="work-content">
          <div className="work-badge">Career Opportunity</div>
          <h3>Want to work with us?</h3>
          <p>
            We're always looking for talented individuals who are passionate about 
            innovation and digital transformation. Share your details and let's 
            build the future together!
          </p>
          <div className="work-stats">
            <div className="stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Team Members</div>
            </div>
            <div className="stat">
              <div className="stat-number">100+</div>
              <div className="stat-label">Projects Delivered</div>
            </div>
            <div className="stat">
              <div className="stat-number">8+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
          <button className="work-btn" onClick={handleJoinOurTeam}>
            Join Our Team
          </button>
        </div>
        <div className="work-graphic">
          <div className="graphic-element">🚀</div>
        </div>
      </div>
    </section>
  );
}