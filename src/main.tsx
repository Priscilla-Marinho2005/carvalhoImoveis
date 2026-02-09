import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import ScrollRestoration from './components/ScrollRestoration'

if ("scrollRestoration" in history) {
  try {
    history.scrollRestoration = "manual";
  } catch {
    // ignore silently
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollRestoration />
      <App />
    </BrowserRouter>
  </StrictMode>,
)
