// Pet Care & Clinical Mindmap Cards Offline Service Worker (PWA)
const CACHE_NAME = "pet-care-cards-pwa-v20261219-6";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./behavior.html",
  "./health.html",
  "./scenarios.html",
  "./reference.html",
  "./manifest.json",
  "./icon.svg",
  "./styles.css",
  "./visuals.css",
  "./site_ux.css",
  "./app.js",
  "./visuals.js",
  "./site_ux.js",
  "./data/care_cards.js",
  "./data/behavior_cards.js",
  "./data/health_cards.js",
  "./data/visuals_overlay.js",
  "./data/clinical_overlay.js",
  "./data/scenarios_data.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
