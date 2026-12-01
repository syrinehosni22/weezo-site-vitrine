import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le client est autonome : il appelle l'API via VITE_API_URL (voir .env.example).
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
