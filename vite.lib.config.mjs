import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Library build of src/lib into dist/ (yarn build). React and i18next are peer
// dependencies, so they stay external: the consumer's copies are used.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    lib: {
      entry: 'src/lib/index.js',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'i18next', 'react-i18next'],
    },
  },
});
