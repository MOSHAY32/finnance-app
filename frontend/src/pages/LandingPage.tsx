import React from 'react';
import './LandingPage.css';
import heroImage from '../assets/hero.jpg'// תמונת ראשית
import feature1 from '../assets/feature1.jpg';

function LandingPage() {
  return (
    <div className="landing-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Discover the Ultimate Tool</h1>
          <p>Boost your productivity, manage your tasks, and achieve more every day.</p>
          <button className="cta-btn">Get Started</button>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Product hero" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>What You Get</h2>
        <div className="features-grid">
          <div className="feature-card">
            <img src={feature1} alt="Feature 1" />
            <h3>Feature One</h3>
            <p>Easy to use interface with powerful tools.</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <h2>Ready to start?</h2>
        <p>Join thousands of users who are already maximizing their potential.</p>
        <button className="cta-btn">Sign Up Now</button>
      </section>
    </div>
  );
}

export default LandingPage;