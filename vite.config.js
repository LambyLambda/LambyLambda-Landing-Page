import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// In development, /api is proxied to the Academy backend. Set VITE_API_TARGET in .env (use https:// for the live server).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    server: {
      port: 5174,
      proxy: { '/api': { target: 'https://academyaip.youthverses.com' || 'http://localhost:5000', changeOrigin: true, secure: true, followRedirects: true } },
    },
  };
});
