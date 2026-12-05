import fs from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const CERT = 'certs/server.cert';
const KEY = 'certs/server.key';

// `vite --mode prod` (yarn startProd) serves the demo over HTTPS as liturgyoftheday.com,
// with the certificates kept locally in certs/ (gitignored).
const prodServer = () => {
  const missing = [CERT, KEY].filter((file) => !fs.existsSync(file));
  if (missing.length > 0) {
    console.error(`startProd needs ${missing.join(' and ')}; put the certificate and key for liturgyoftheday.com in certs/.`);
    process.exit(1);
  }
  return {
    host: 'liturgyoftheday.com',
    // CRA served this on port 3000; keep the same origin.
    port: 3000,
    strictPort: true,
    https: { cert: fs.readFileSync(CERT), key: fs.readFileSync(KEY) },
  };
};

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: mode === 'prod' ? prodServer() : {},
  build: { outDir: 'build' },
  test: { environment: 'jsdom' },
}));
