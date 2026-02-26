import React from 'react';
import './LandingPage.css';
import { SignedOut, SignInButton } from '@clerk/clerk-react';

const LandingPage: React.FC = () => {
  return (
    <div className="landing-page">

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>Welcome to MyBudgth</h1>
          <p>Your personal budget manager. Track, plan, and grow your finances effortlessly.</p>
          <div className="hero-buttons">
            <SignedOut>
              <SignInButton>
                <button className="btn primary">Sign In</button>
              </SignInButton>
              <button className="btn secondary">Sign Up</button>
            </SignedOut>
          </div>
        </div>
        <div className="hero-image">
          <img src="/images/screenshot1.png" alt="App preview" />
        </div>
      </header>

      {/* Features Section */}
      <section className="features">
        <h2>Why choose MyBudgth?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Track Your Expenses</h3>
            <p>See exactly where your money goes every month.</p>
          </div>
          <div className="feature-card">
            <h3>Smart Budgeting</h3>
            <p>Plan your budget efficiently and achieve your goals.</p>
          </div>
          <div className="feature-card">
            <h3>Visual Insights</h3>
            <p>Interactive charts and reports for clear understanding.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Start managing your budget today!</h2>
        <SignedOut>
          <SignInButton>
            <button className="btn primary large">Sign In / Try Now</button>
          </SignInButton>
        </SignedOut>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 MyBudgth. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;