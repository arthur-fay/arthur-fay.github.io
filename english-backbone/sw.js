/* English Backbone service worker (generated at build time). */
const CACHE = "eb-3eddeebe2377";
const PRECACHE = [
  "./",
  "./apple-touch-icon.png",
  "./assets/atkinson-next-latin-BcXVPD7q.woff2",
  "./assets/atkinson-next-latin-ext-C6vrW8VD.woff2",
  "./assets/index-Cafx4_RP.js",
  "./assets/index-Cjn6WBU_.css",
  "./assets/placement-MhZFptAe.json",
  "./assets/rules-DzIj8PeK.json",
  "./credits.txt",
  "./favicon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("eb-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  // The API is never cached: answers, essays and health checks always go to the server.
  if (url.origin !== self.location.origin || url.pathname.includes("/api/")) return;
  if (request.mode === "navigate") {
    // Pages: try the network first so updates arrive; offline, use the stored app.
    event.respondWith(
      fetch(request).catch(() =>
        caches.open(CACHE).then((cache) => cache.match("./index.html").then((hit) => hit || cache.match("./"))),
      ),
    );
    return;
  }
  event.respondWith(caches.match(request).then((hit) => hit || fetch(request)));
});
