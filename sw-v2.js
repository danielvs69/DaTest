// This is the "Offline page" service worker for Da Pitch

importScripts('https://storage.googleapis.com/workbox-cdn/releases/5.1.2/workbox-sw.js');

const CACHE = "da-pitch-v2";
const offlineFallbackPage = "index.html";
const PRECACHE_ASSETS = [
  "index.html",
  "sports-config.js",
  "manifest.json",
  "DanielDaPitch.png",
  "app-icon.png"
];

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE && key !== "pwabuilder-page")
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

if (workbox.navigationPreload.isSupported()) {
  workbox.navigationPreload.enable();
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const preloadResp = await event.preloadResponse;
        if (preloadResp) return preloadResp;

        const networkResp = await fetch(event.request);
        const cache = await caches.open(CACHE);
        cache.put(offlineFallbackPage, networkResp.clone());
        return networkResp;
      } catch (error) {
        const cache = await caches.open(CACHE);
        const cachedResp = await cache.match(offlineFallbackPage);
        if (cachedResp) return cachedResp;
        return caches.match("pwabuilder-page");
      }
    })());
    return;
  }

  const url = new URL(event.request.url);
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cachedResp = await cache.match(event.request);
      if (cachedResp) {
        fetch(event.request)
          .then((netResp) => {
            if (netResp && netResp.ok) {
              cache.put(event.request, netResp.clone());
            }
          })
          .catch(() => {});
        return cachedResp;
      }

      try {
        const netResp = await fetch(event.request);
        if (netResp && netResp.ok) {
          cache.put(event.request, netResp.clone());
        }
        return netResp;
      } catch (error) {
        return new Response("Offline", { status: 503, statusText: "Offline" });
      }
    })());
  }
});
