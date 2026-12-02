
const bucket = "jovexa-design-09f7e8f784bd2b10";
const assets = ["/network/apple-touch-icon.png","/network/icon.svg","/network/index.html","/network/manifest.webmanifest","/network/pwa-192x192.png","/network/pwa-512x512.png","/network/pwa-maskable-512x512.png","/network/assets/index-CqvQgFOH.css","/network/assets/index-DgMXzbBU.js","/network/assets/aistudio/Jovexa_Logo_c62a87c2.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(bucket).then(c => c.addAll(assets))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys =>
  Promise.all(keys.filter(k => k.startsWith('jovexa-design-') && k !== bucket).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith('/network/')) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.open(bucket).then(c => c.match('/network/index.html'))));
  } else if (assets.includes(url.pathname)) {
    e.respondWith(caches.open(bucket).then(c => c.match(url.pathname)).then(r => r || fetch(e.request)));
  }
});