import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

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
import { upgradeLegacyHash, watchLegacyHashes } from './utils/legacyHash';
import App from './App';

// Turn old links like #page-pricing or #services into the new routes.
upgradeLegacyHash();
watchLegacyHashes();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <UiProvider>
        <FunnelProvider>
          <App />
        </FunnelProvider>
      </UiProvider>
    </HashRouter>
  </StrictMode>,
);
