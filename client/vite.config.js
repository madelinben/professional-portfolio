import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Served from https://madelinben.github.io/professional-portfolio/ (GitHub Pages project site).
export default defineConfig({
  base: '/professional-portfolio/',
  plugins: [react()],
  // The source keeps the old .js extension for JSX files.
  esbuild: { loader: 'jsx', include: /src\/.*\.jsx?$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
  build: { outDir: 'dist' },
});
