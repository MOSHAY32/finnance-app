import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/clerk-react'
import App from './App'
import './index.css'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  console.warn('Missing VITE_CLERK_PUBLISHABLE_KEY in environment')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY || ''}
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
  </StrictMode>,
)