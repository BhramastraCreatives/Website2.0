import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Self-hosted fonts (no request to Google Fonts)
import '@fontsource/syncopate/400.css';
import '@fontsource/syncopate/700.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/caveat/600.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/utilities.css';

import { UiProvider } from './context/UiContext';
import { FunnelProvider } from './context/FunnelContext';
import { upgradeLegacyHash } from './utils/legacyHash';
import App from './App';

// Turn old links like #/pricing or #page-pricing into clean URLs (/pricing/).
upgradeLegacyHash();

const app = (
  <StrictMode>
    <BrowserRouter>
      <UiProvider>
        <FunnelProvider>
          <App />
        </FunnelProvider>
      </UiProvider>
    </BrowserRouter>
  </StrictMode>
);

// Pages are prerendered at build time (scripts/prerender.mjs), so React
// attaches to the existing HTML when it was rendered for this address.
// Checkout pages ship an empty shell, and an old hash link lands on HTML for a
// different page, so those render from scratch.
const root = document.getElementById('root');
const { pathname } = window.location;
const here = pathname.endsWith('/') ? pathname : `${pathname}/`;
const rendered = root.dataset.route;
if (root.hasChildNodes() && (rendered === '*' || rendered === here)) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  createRoot(root).render(app);
}
