// src/components/DashboardHeader.tsx
import { UserButton, SignOutButton } from '@clerk/clerk-react';

export function DashboardHeader() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px', backgroundColor: '#020617', color: '#fff' }}>
      <h2>Dashboard</h2>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <UserButton />
        <SignOutButton>
          <button style={{ border: '1px solid #fff', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', padding: '5px 10px', cursor: 'pointer' }}>
            Sign Out
          </button>
        </SignOutButton>
      </div>
    </div>
  );
}