/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import './App.css';

const API_URL = 'https://osumare-task-api.onrender.com/tasks';

function App() {
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      setFormStatus('Please complete all required fields.');
      return;
    }
    setFormStatus('Thank you! Your query has been submitted.');
    setFormData({ fullName: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="landing-scope">
      <header className="global-header">
        <nav className="nav-container" aria-label="Primary Navigation">
          <div className="brand-logo"><span className="logo-accent">Osumare</span> Marketing</div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact" className="cta-nav-btn">Get In Touch</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="about" className="hero-viewport">
          <div className="hero-content">
            <h1>Empowered by Data, <br/><span className="highlight-text">Designed for Clarity</span></h1>
            <p>Enhancing your digital competitiveness through deep analytics and cutting-edge design operational frameworks.</p>
            <a href="#contact" className="action-button">Explore Services</a>
          </div>
        </section>

        <section id="services" className="services-viewport">
          <div className="section-title-wrap">
            <h2>Our Core Capabilities</h2>
          </div>
          <div className="services-grid">
            <div className="service-card"><h3>🎨 Branding</h3><p>Artistry opinion & strategy behind every visual choice.</p></div>
            <div className="service-card"><h3>💻 Web Development</h3><p>Innovation where each frame and pixel tells a creative story.</p></div>
            <div className="service-card"><h3>📈 Digital Marketing</h3><p>A harmonious blend of data creativity and analytics.</p></div>
          </div>
        </section>

        <section id="contact" className="contact-viewport">
          <div className="form-card-container">
            <h2>Get Query Assistance</h2>
            {formStatus && <div className="status-toast" role="alert">{formStatus}</div>}
            <form onSubmit={handleFormSubmit} className="inquiry-form">
              <input type="text" placeholder="Full Name *" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} required />
              <input type="email" placeholder="Email Address *" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
              <input type="tel" placeholder="Phone *" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} required />
              <textarea placeholder="Message" rows="4" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
              <button type="submit" className="submit-btn">Submit Request</button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
