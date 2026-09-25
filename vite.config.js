import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  esbuild: { legalComments: 'none', drop: ['debugger'] },
  build: {
    target: 'es2020', cssCodeSplit: true, sourcemap: false, reportCompressedSize: false,
    rollupOptions: { output: { compact: true, manualChunks: { 'router-vendor': ['react-router-dom'] } } },
  },
});
