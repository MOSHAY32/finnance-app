// src/components/LandingNavbar.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import './LandingNavbar.css';

export const LandingNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="landing-navbar">
      <div className="logo-box">
        <div className="logo-icon">MM</div>
        <div className="logo-text">
          <span className="logo-my">My</span>
          <span className="logo-money">Money</span>
        </div>
      </div>

      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
        <Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>
        <Link to="/monthly-form" onClick={() => setIsOpen(false)}>Monthly Report</Link>
        <Link to="/my-properties" onClick={() => setIsOpen(false)}>My Properties</Link>
        <Link to="/stocks-page" onClick={() => setIsOpen(false)}>My Stocks</Link>

        <SignedOut>
          <SignInButton mode="modal"><button className="auth-btn">Login</button></SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
    </nav>
  );
};