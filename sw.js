// My Coach - Service Worker for PWA Offline Support
const CACHE_NAME = 'mycoach-v1';
const urlsToCache = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './phase2.js',
  './phase3.js',
  './phase4.js',
  './manifest.json'
];

// Install event - cache all essential files
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('My Coach: Caching app shell');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve from cache, fall back to network
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        return fetch(event.request).catch(function() {
          // If both cache and network fail, serve a basic offline page
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            console.log('My Coach: Deleting old cache');
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Handle messages from the page (for debugging)
self.addEventListener('message', function(event) {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});