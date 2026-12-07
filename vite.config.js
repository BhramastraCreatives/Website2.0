import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site uses clean URLs (/services/seo-growth-marketing/) and every page is
// prerendered into its own folder by scripts/prerender.mjs, so assets are
// referenced from the domain root.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    // One stylesheet for the whole site (about 10 KB gzipped). Prerendered
    // pages then paint fully styled before any page script loads, instead of
    // jumping when a lazy page's CSS arrives.
    cssCodeSplit: false,
    // Lets the prerender add <link rel="modulepreload"> for each page's script.
    manifest: true,
  },
});
