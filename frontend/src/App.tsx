// src/App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import {
  SignIn,
  SignUp,
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from '@clerk/clerk-react';

import './App.css';

import MyPropertiesPage from './pages/MyPropertiesPage';
import DashboardPage from './pages/DashbordPage';
import CreateMonthlyBudget from './pages/CreateMonthlyBudget';
import LandingPage from './pages/LandingPage';
import Stocks from './pages/Stocks';

// --- Sidebar ---
const Sidebar = () => (
  <aside className="sidebar">
    <div className="brand">
      <div className="logo-box">
        <div className="logo-icon">MM</div>
        <div className="logo-text">
          <span className="logo-my">My</span>
          <span className="logo-money">Money</span>
        </div>
      </div>
    </div>

    <nav className="nav">
      <Link to="/dashboard" className="nav-link">Dashboard</Link>
      <Link to="/monthly-form" className="nav-link">Create monthly report</Link>
      <Link to="/my-properties" className="nav-link">My Properties</Link>
      <Link to="/stocks-page" className="nav-link">My Stocks</Link>

      {/* --- Login / Logout --- */}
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

// --- Protected Layout ---
const ProtectedLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="app-shell">
    <Sidebar />
    <main className="main">
      <section className="content">{children}</section>
    </main>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LandingPage פתוח לכל */}
        <Route path="/" element={<LandingPage />} />

        {/* Clerk Auth Pages */}
        <Route path="/sign-in" element={<div className="auth-page"><SignIn /></div>} />
        <Route path="/sign-up" element={<div className="auth-page"><SignUp /></div>} />

        {/* Protected Routes - כרגע ללא בדיקה */}
        <Route path="/dashboard" element={
          <ProtectedLayout><DashboardPage /></ProtectedLayout>
        } />

        <Route path="/monthly-form" element={
          <ProtectedLayout><CreateMonthlyBudget /></ProtectedLayout>
        } />

        <Route path="/my-properties" element={
          <ProtectedLayout><MyPropertiesPage /></ProtectedLayout>
        } />

       

        <Route path="/stocks-page" element={
          <ProtectedLayout><Stocks /></ProtectedLayout>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;