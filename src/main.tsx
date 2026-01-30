import React, { StrictMode } from 'react'
import ReactDOM from 'react-dom'
import { createRoot } from 'react-dom/client'
import axe from '@axe-core/react'
import './index.css'
import App from './App.tsx'

if (import.meta.env.DEV) {
  // Initialize axe-core accessibility audits in development.
  // Runs in the background and reports issues to the console.
  axe(React, ReactDOM, 1000)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
