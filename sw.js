const CACHE_NAME = 'pruefkarten-v4';
const APP_SHELL = ['./', './index.html', './styles.css', './app.js', './cards.js', './leitfaden.js', './manifest.json', './icon.svg'];
const PDF_LIBRARIES = [
  'https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js',
  'https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.4/dist/jspdf.plugin.autotable.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await Promise.allSettled(PDF_LIBRARIES.map(async (url) => {
      const request = new Request(url, { mode: 'cors' });
      const response = await fetch(request);
      if (!response.ok) throw new Error(`PDF-Bibliothek nicht verfügbar: ${url}`);
      await cache.put(request, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const isPDFLibrary = PDF_LIBRARIES.includes(request.url);
  if (request.method !== 'GET' || (new URL(request.url).origin !== self.location.origin && !isPDFLibrary)) return;

  event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
    }
    return response;
  }).catch(() => request.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});