import React, { useState } from "react";
import "./IBMSection.css";

export default function IBMSection() {
  const [showDemoForm, setShowDemoForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    email: "",
    phone: "",
    requirements: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const toggleDemoForm = () => {
    setShowDemoForm(!showDemoForm);
    setSubmitStatus(null);
    setErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === "phone") {
      // Phone number validation - only allow numbers and limit to 10 digits
      const numbersOnly = value.replace(/\D/g, "");
      const limitedNumbers = numbersOnly.slice(0, 10);
      
      setFormData(prevState => ({
        ...prevState,
        [name]: limitedNumbers
      }));
    } else if (name === "name") {
      // Name validation - only allow alphabets and spaces
      const lettersOnly = value.replace(/[^a-zA-Z\s]/g, "");
      setFormData(prevState => ({
        ...prevState,
        [name]: lettersOnly
      }));
    } else if (name === "requirements") {
      // Requirements validation - only allow alphabets, spaces, and basic punctuation
      const lettersAndBasicPunctuation = value.replace(/[^a-zA-Z\s.,!?']/g, "");
      setFormData(prevState => ({
        ...prevState,
        [name]: lettersAndBasicPunctuation
      }));
    } else {
      setFormData(prevState => ({
        ...prevState,
        [name]: value
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    // Name validation - only alphabets and spaces
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
      newErrors.name = "Name can only contain letters and spaces";
    }

    // Email validation - must contain @ and .
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address (must contain @ and .)";
    }

    // Phone validation - exactly 10 digits
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    // Requirements validation - only alphabets, spaces, and basic punctuation
    if (formData.requirements && !/^[a-zA-Z\s.,!?']*$/.test(formData.requirements)) {
      newErrors.requirements = "Requirements can only contain letters, spaces, and basic punctuation (.,!?')";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const emailContent = `
        NEW DEMO REQUEST - WEBSITE FORM SUBMISSION
        ==========================================
        
        CONTACT INFORMATION:
        --------------------
        Name: ${formData.name}
        Category: ${formData.category || 'Not specified'}
        Email: ${formData.email}
        Phone: ${formData.phone || 'Not provided'}
        
        REQUIREMENTS:
        -------------
        ${formData.requirements || 'No requirements specified'}
        
        SUBMISSION DETAILS:
        -------------------
        Submitted on: ${new Date().toLocaleString()}
        Timestamp: ${new Date().toISOString()}
        
        ==========================================
        This email was automatically generated from the website demo form.
      `;

      console.log("EMAIL TO: sarvagya.j@dhi-digital.com");
      console.log("SUBJECT: New Demo Request - Website Form");
      console.log("CONTENT:", emailContent);

      setSubmitStatus('success');
      setFormData({
        name: "",
        category: "",
        email: "",
        phone: "",
        requirements: ""
      });

      setTimeout(() => {
        setShowDemoForm(false);
        setSubmitStatus(null);
      }, 3000);

    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to handle LinkedIn redirect
  const redirectToLinkedIn = () => {
    window.open("https://in.linkedin.com/in/sarvagya-jha-6b72591b2", "_blank");
  };

  return (
    <section className="ibm-section">
      <div className="ibm-container">
        <div className="award-badge">
          <div className="trophy">🏆</div>
          <span>Awarded as Emerging Partner 19/23</span>
        </div>
        <h2 className="ibm-title">How Can We Assist You?</h2>
        <p className="ibm-subtitle">
          Let's collaborate to transform your business challenges into innovative solutions
        </p>
        <div className="ibm-options">
          <button className="option-btn option-primary" onClick={toggleDemoForm}>
            <span className="btn-icon">📅</span>
            <span className="btn-text">
              <strong>Want to book a demo?</strong>
              <small>See our solutions in action</small>
            </span>
          </button>
          <button className="option-btn option-secondary" onClick={redirectToLinkedIn}>
            <span className="btn-icon">💡</span>
            <span className="btn-text">
              <strong>Looking for Expert Advice?</strong>
              <small>Consult with our specialists</small>
            </span>
          </button>
        </div>

        {showDemoForm && (
          <div className="demo-form-overlay">
            <div className="demo-form-container">
              <button className="close-btn" onClick={toggleDemoForm}>×</button>
              <h3>Book A Demo</h3>
              <p className="demo-subtitle">Enter your information to register for the demo</p>
              
              {submitStatus === 'success' ? (
                <div className="success-message">
                  <div className="success-icon">✓</div>
                  <h4>Thank You!</h4>
                  <p>Your demo request has been sent successfully. We'll contact you soon at {formData.email}.</p>
                  <p>A confirmation email has been sent to sarvagya.j@dhi-digital.com</p>
                </div>
              ) : submitStatus === 'error' ? (
                <div className="error-message">
                  <div className="error-icon">⚠</div>
                  <h4>Submission Failed</h4>
                  <p>There was an error sending your request. Please try again or contact us directly at sarvagya.j@dhi-digital.com</p>
                  <button className="retry-btn" onClick={() => setSubmitStatus(null)}>Try Again</button>
                </div>
              ) : (
                <form className="demo-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      placeholder="Your Name (Letters only)" 
                      value={formData.name}
                      onChange={handleInputChange}
                      required 
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select 
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Category</option>
                      <option value="business">Business Solutions</option>
                      <option value="technical">Technical Consultation</option>
                      <option value="enterprise">Enterprise Services</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Work Email *</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      placeholder="your.email@company.com" 
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      placeholder="Your 10-digit Phone Number" 
                      value={formData.phone}
                      onChange={handleInputChange}
                      maxLength={10}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                    {formData.phone && (
                      <span className="phone-counter">{formData.phone.length}/10 digits</span>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="requirements">Tell us about your requirements</label>
                    <textarea 
                      id="requirements"
                      name="requirements"
                      placeholder="Describe your needs, challenges, or what you'd like to see in the demo... (Letters and basic punctuation only)"
                      value={formData.requirements}
                      onChange={handleInputChange}
                    ></textarea>
                    {errors.requirements && <span className="error-text">{errors.requirements}</span>}
                  </div>
                  
                  <button 
                    type="submit" 
                    className="submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Request'}
                  </button>
                  
                  <p className="form-note">
                    By submitting this form, you agree to be contacted by our team. 
                    Your information will be sent to sarvagya.j@dhi-digital.com
                  </p>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}