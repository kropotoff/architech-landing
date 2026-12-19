import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './App'

// The build pre-renders the page into #root (scripts/prerender.mjs); React attaches to that HTML
hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <App />
  </StrictMode>,
)
