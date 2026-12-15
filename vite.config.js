import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base` can be changed (e.g. '/wedding/') when deploying to a sub-path such as GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    target: 'es2019',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap')) return 'gsap';
          if (id.includes('node_modules/react')) return 'react';
        },
      },
    },
  },
});
