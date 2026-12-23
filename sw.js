// Pet Care & Clinical Mindmap Cards Offline Service Worker (PWA)
const CACHE_NAME = "pet-care-cards-pwa-v20261223-1-pwa-mob";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./care.html",
  "./behavior.html",
  "./health.html",
  "./scenarios.html",
  "./reference.html",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./og-cover.svg",
  "./styles.css",
  "./visuals.css",
  "./site_ux.css",
  "./home.css",
  "./app.js",
  "./visuals.js",
  "./site_ux.js",
  "./home.js",
  "./data/care_cards.js",
  "./data/behavior_cards.js",
  "./data/health_cards.js",
  "./data/visuals_overlay.js",
  "./data/clinical_overlay.js",
  "./data/scenarios_data.js",
  "./data/reference_db.js"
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

  // Network-first with cache fallback so updates apply immediately while preserving full offline PWA support
  // Network-first for HTML pages so fresh updates show immediately (fallback to cache when offline)
  if (req.mode === "navigate" || url.pathname.endsWith(".html")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          const cacheKey = new Request(url.origin + url.pathname);
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
