import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // This tells Vite to proxy requests starting with '/api' to your Spring Boot app
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // The default port for your Spring Boot backend
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        // Needed for Spring Security's session/cookies to work correctly
        cookieDomainRewrite: 'localhost',
      },
    },
  },
});