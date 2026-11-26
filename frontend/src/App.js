import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      setFormStatus('Please complete all mandatory form fields.');
      return;
    }
    setFormStatus('Thank you! Your query message has been received successfully.');
    setFormData({ fullName: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="landing-scope">
      {/* Accessibility Compliant Header Navigation */}
      <header className="global-header">
        <nav className="nav-container" aria-label="Primary Navigation">
          <div className="brand-logo">
            <span className="logo-accent">Osumare</span> Marketing Solutions
          </div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#culture">Culture</a></li>
            <li><a href="#contact" className="cta-nav-btn">Get In Touch</a></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* Responsive Hero Segment */}
        <section id="about" className="hero-viewport">
          <div className="hero-content">
            <h1>Empowered by Data, <br/><span className="highlight-text">Designed for Clarity</span></h1>
            <p>Enhancing your digital competitiveness through deep analytics, precision engineering, and cutting-edge operational frameworks.</p>
            <a href="#contact" className="action-button">Explore Services</a>
          </div>
        </section>

        {/* Capabilities Grid Layout Section */}
        <section id="services" className="services-viewport">
          <div className="section-title-wrap">
            <h2>Our Core Capabilities</h2>
            <p>Discover why businesses consistently place their digital trust in Osumare.</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="card-icon" aria-hidden="true">🎨</div>
              <h3>Branding Identity</h3>
              <p>Sharing deep artistry opinions and deliberate conceptual strategies behind every visual and layout milestone choose.</p>
            </div>
            <div className="service-card">
              <div className="card-icon" aria-hidden="true">💻</div>
              <h3>Web Development</h3>
              <p>Exquisite performance-optimized code engineering where each frame and pixel satisfies fluid screen dimensions.</p>
            </div>
            <div className="service-card">
              <div className="card-icon" aria-hidden="true">📈</div>
              <h3>Digital Marketing</h3>
              <p>A comprehensive 360-degree approach stretching from social platforms to search engines with fine analytics.</p>
            </div>
          </div>
        </section>

        {/* Organizational Culture Context Section */}
        <section id="culture" className="culture-viewport">
          <div className="culture-container">
            <div className="culture-text">
              <h2>Ready to Elevate Your Online Footprint</h2>
              <p>Just like a rainbow represents vibrant diversity, we build tailored strategies matching your specific localized market demands.</p>
              <ul className="perk-list">
                <li>✓ Weekly Performance Reports</li>
                <li>✓ Direct Access to Concerned Project Managers</li>
                <li>✓ Data-Driven Optimization Adjustments</li>
              </ul>
            </div>
          </div>
        </section>

        {/* WCAG Compliant Form Submission Container */}
        <section id="contact" className="contact-viewport">
          <div className="form-card-container">
            <h2>Get Query Assistance</h2>
            <p>Submit details below to let our team look into your project parameters.</p>
            
            {formStatus && <div className="status-toast" role="alert">{formStatus}</div>}
            
            <form onSubmit={handleFormSubmit} className="inquiry-form">
              <div className="input-group">
                <label htmlFor="fullName">Full Name *</label>
                <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleInputChange} required />
              </div>
              <div className="input-group">
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required />
              </div>
              <div className="input-group">
                <label htmlFor="phone">Phone Contact *</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} required />
              </div>
              <div className="input-group">
                <label htmlFor="message">Message Parameters</label>
                <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleInputChange}></textarea>
              </div>
              <button type="submit" className="submit-btn">Submit Request</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="global-footer">
        <p>© 2026 Osumare Marketing Solutions Pvt. Ltd. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
