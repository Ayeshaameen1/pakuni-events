import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true, // Google sign-in only accepts the exact origin you registered
    proxy: { '/api': 'http://127.0.0.1:5000' },
    // needed by Google's sign-in popup on http://localhost
    headers: { 'Referrer-Policy': 'no-referrer-when-downgrade', 'Cross-Origin-Opener-Policy': 'same-origin-allow-popups' },
  },
});
