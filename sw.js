const CACHE_NAME = 'fuelmap-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  'https://api-maps.yandex.ru/2.1/?apikey=39bb5682-eeca-4db0-810c-4ac4a8c187ed&lang=ru_RU'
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
      .then(response => response || fetch(event.request))
  );
});
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(name => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    })
  );
});