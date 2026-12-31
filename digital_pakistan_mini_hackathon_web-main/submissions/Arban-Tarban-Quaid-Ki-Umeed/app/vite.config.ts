import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/digital_pakistan_mini_hackathon_web/',
  server: {
    allowedHosts: ['.loca.lt'],
  },
  preview: {
    allowedHosts: true,
  },
});
