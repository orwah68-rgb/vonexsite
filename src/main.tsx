import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

const root = document.getElementById('root')!;
// Pages are prerendered to full HTML at build time; hydrate them so the
// content is visible before JavaScript loads. Fall back to a normal render.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
