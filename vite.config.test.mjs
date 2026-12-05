import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, expect, it } from 'vitest';
import config from './vite.config.mjs';

const originalCwd = process.cwd();
afterEach(() => process.chdir(originalCwd));

// CRA served `startProd` on port 3000; keep that origin (https://liturgyoftheday.com:3000).
it('startProd serves liturgyoftheday.com over HTTPS on port 3000', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lotd-certs-'));
  fs.mkdirSync(path.join(dir, 'certs'));
  fs.writeFileSync(path.join(dir, 'certs', 'server.cert'), 'cert');
  fs.writeFileSync(path.join(dir, 'certs', 'server.key'), 'key');
  process.chdir(dir);
  const { server } = config({ mode: 'prod', command: 'serve' });
  expect(server.host).toBe('liturgyoftheday.com');
  expect(server.port).toBe(3000);
  expect(server.strictPort).toBe(true);
  expect(server.https.cert.toString()).toBe('cert');
});
