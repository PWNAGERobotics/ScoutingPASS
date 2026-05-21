const CACHE_NAME = 'scoutingpass-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './pit.html',
  './favicon.ico',
  './resources/css/scoutingPASS.css',
  './resources/js/scoutingPASS.js',
  './resources/js/TBAInterface.js',
  './resources/js/googleSheets.js',
  './resources/js/easy.qrcode.min.js',
  './2026/rebuilt_config.js',
  './2026/rebuilt_pit_scouting.js',
  './2026/half_field.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});
