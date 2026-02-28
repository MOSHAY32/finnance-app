import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/clerk-react'
import './index.css'
import App from './App'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
console.log("CLERK KEY:", PUBLISHABLE_KEY) // 👈 תוסיף פה

if (!PUBLISHABLE_KEY) {
  console.error('Missing VITE_CLERK_PUBLISHABLE_KEY')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      afterSignInUrl="/dashboard"
      afterSignUpUrl="/dashboard"
      afterSignOutUrl="/"
      appearance={{
        variables: {
          colorPrimary: '#38bdf8',
          colorBackground: '#020617',
          colorText: '#e5e7eb',
          colorInputBackground: '#020617',
          borderRadius: '1rem',
        },
      }}
    >
      
      <App />
    </ClerkProvider>
  </StrictMode>
)