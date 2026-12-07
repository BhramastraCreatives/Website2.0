import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { UiProvider } from './context/UiContext';
import { FunnelProvider } from './context/FunnelContext';
import App from './App';

export { getRouteMeta, getStructuredData, INDEXABLE_ROUTES, PRIVATE_ROUTES } from './data/seo';

// Renders one route to HTML for scripts/prerender.mjs. prerenderToNodeStream
// waits for lazy-loaded pages, so the HTML holds the full page content.
export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <UiProvider>
          <FunnelProvider>
            <App />
          </FunnelProvider>
        </UiProvider>
      </StaticRouter>
    </StrictMode>,
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
