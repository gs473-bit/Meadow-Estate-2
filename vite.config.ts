import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: '/', // Fixes asset paths in production
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    // Removed the AI Studio sandbox restrictions for normal local/production use
    server: {
      hmr: true,
      watch: {},
    },
  };
});