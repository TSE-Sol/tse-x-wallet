import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The built page goes into docs/, which GitHub Pages serves.
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'docs', emptyOutDir: true, sourcemap: false },
});
