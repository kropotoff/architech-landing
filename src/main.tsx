import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'

const rootElement = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// `npm run build` pre-renders the page into #root (scripts/prerender.mjs); the dev server and a
// build without that step serve an empty #root, which React must render from scratch instead
const hasPrerenderedHtml = rootElement.hasChildNodes()
if (hasPrerenderedHtml) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
