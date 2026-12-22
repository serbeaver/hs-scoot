const CACHE_NAME = "hs-scoots-v14";
const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css?v=12",
  "./script.js?v=12",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./hs-scoot.jpg",
  "./deck-1.jpeg",
  "./deck-2.jpeg",
  "./indoor-scooter.jpeg",
  "./allen-key.jpeg",
  "./killer-pads-soft.jpeg",
  "./killer-pads-hard.jpeg",
  "./atlas-wheel.webp",
  "./atlas-wheel-color.webp",
  "./hero-scooter.svg",
  "./commute.svg",
  "./fold.svg",
  "./night.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("hs-scoots-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          event.waitUntil(
            caches.open(CACHE_NAME)
              .then((cache) => cache.put("./index.html", response.clone()))
          );
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request);
    })
  );
});
