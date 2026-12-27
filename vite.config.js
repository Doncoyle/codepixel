import { defineConfig } from 'vite';

// Writes a service worker that pre-caches the built files, so the site opens offline.
const serviceWorker = () => ({
  name: 'service-worker',
  generateBundle(_, bundle) {
    const files = ['/', '/manifest.json', '/favicon.svg', '/circuit.svg', '/poster-bg.svg', '/contact-qr.svg', '/codepixel.vcf',
      ...Object.keys(bundle).filter((f) => !f.endsWith('.html')).map((f) => '/' + f)];
    this.emitFile({ type: 'asset', fileName: 'service-worker.js', source: `
const CACHE = 'codepixel-${Date.now()}';
const FILES = ${JSON.stringify(files)};
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() =>
    caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then((r) => r || caches.match('/'))));
});
` });
  },
});

export default defineConfig({ esbuild: { jsx: 'automatic' }, plugins: [serviceWorker()], server: { port: 6178 }, preview: { port: 6178 } });
