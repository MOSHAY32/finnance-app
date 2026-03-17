// src/components/Sidebar.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import './Sidebar.css';

export const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo-box">
          <div className="logo-icon">MM</div>
          <div className="logo-text">
            <span>My</span>
            <span>Money</span>
          </div>
        </div>
      </div>

      <nav className="nav">
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/monthly-form" className="nav-link">Monthly Report</Link>
        <Link to="/my-properties" className="nav-link">My Properties</Link>
        <Link to="/stocks-page" className="nav-link">My Stocks</Link>
        <Link to="/history-page" className="nav-link">History</Link>


        <SignedOut>
          <SignInButton mode="modal">
            <button className="nav-link">Login</button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </nav>
    </aside>
  );
};