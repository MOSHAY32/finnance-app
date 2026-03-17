// src/App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SignIn, SignUp } from '@clerk/clerk-react';

import './App.css';

import DashboardPage from './pages/DashbordPage';
import MyPropertiesPage from './pages/MyPropertiesPage';
import CreateMonthlyBudget from './pages/CreateMonthlyBudget';
import Stocks from './pages/Stocks';
import LandingPage from './pages/LandingPage';
import ProtectedLayout from './layouts/ProtectedLayout';

function App() {
  const centerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Clerk SignIn / SignUp עם מרכז */}
        <Route
          path="/sign-in"
          element={
            <div style={centerStyle}>
              <SignIn />
            </div>
          }
        />
        <Route
          path="/sign-up"
          element={
            <div style={centerStyle}>
              <SignUp />
            </div>
          }
        />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedLayout>
              <DashboardPage />
            </ProtectedLayout>
          }
        />
        <Route
          path="/monthly-form"
          element={
            <ProtectedLayout>
              <CreateMonthlyBudget />
            </ProtectedLayout>
          }
        />
        <Route
          path="/my-properties"
          element={
            <ProtectedLayout>
              <MyPropertiesPage />
            </ProtectedLayout>
          }
        />
        <Route
          path="/stocks-page"
          element={
            <ProtectedLayout>
              <Stocks />
            </ProtectedLayout>
          }
        />
      

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;