// src/layouts/ProtectedLayout.tsx
import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { LandingNavbar } from '../components/LandingNavbar';

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="app-shell" style={{ display: 'flex' }}>
    <Sidebar />           {/* נראה רק ב‑Desktop */}
    <div style={{ flex: 1 }}>
      <LandingNavbar />   {/* נראה רק ב‑Mobile */}
      <main className="main">
        <section className="content">{children}</section>
      </main>
    </div>
  </div>
);

export default ProtectedLayout;