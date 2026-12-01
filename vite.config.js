import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes the production build work from any folder or static host.
// The app uses hash routing, so no server rewrite rules are needed.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
});
