import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration enabling the React plugin.
// Additional configuration can be added here as your project grows.
export default defineConfig({
  plugins: [react()],
});