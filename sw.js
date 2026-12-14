const CACHE_NAME = "dawit-geez-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./audio/sunday.mp3",
  "./audio/monday.mp3",
  "./audio/tuesday.mp3",
  "./audio/wednesday.mp3",
  "./audio/thursday.mp3",
  "./audio/friday.mp3",
  "./audio/saturday.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});