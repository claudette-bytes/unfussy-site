import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/global.css'
import './styles/layout.css'
import './styles/home.css'
import './styles/calculator.css'
import './styles/preview.css'
import './styles/pages.css'
import './styles/home-a.css'
import './styles/refresh.css'
import './styles/home-new.css'
import './styles/home-q.css'
import './styles/home-odd.css'
import './styles/home-odd-opts.css'
import './styles/odd-pages.css'
import App from './App'

// Pages are prerendered at build time, so the browser picks up that HTML rather than drawing it again.
const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
