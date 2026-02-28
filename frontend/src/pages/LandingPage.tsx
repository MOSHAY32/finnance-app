import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';
import heroImage from '../assets/hero.jpg';

function LandingPage() {
  return (
    <div className="landing-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Discover the Ultimate Tool</h1>
          <p>Boost your productivity, manage your tasks, and achieve more every day.</p>
          <Link to="/sign-in" className="cta-btn">
            Get Started
          </Link>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Product hero" />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <h2>Ready to start?</h2>
        <p>Join thousands of users who are already maximizing their potential.</p>
        <Link to="/sign-up" className="cta-btn">
          Sign Up Now
        </Link>
      </section>
    </div>
  );
}

export default LandingPage;