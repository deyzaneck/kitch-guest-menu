const SHELL_CACHE = "kitch-shell-v11";
const MEDIA_CACHE = "kitch-media-v1";

const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/tokens.css",
  "./css/app.css",
  "./js/icons.js",
  "./js/menu-data.js",
  "./js/cart-engine.js",
  "./js/app.js",
  "./assets/fonts/FSRenaissanceProRg.woff",
  "./assets/brand/kitch-wordmark.png",
  "./assets/brand/icon-192.png",
  "./assets/brand/icon-512.png",
  "./assets/brand/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  const keep = new Set([SHELL_CACHE, MEDIA_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

function cacheFirst(request, cacheName) {
  return caches.open(cacheName).then((cache) =>
    cache.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((res) => {
        if (res && res.ok) {
          cache.put(request, res.clone());
        }
        return res;
      });
    })
  );
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Фото напитков и миниатюры живут в отдельном кэше MEDIA_CACHE, чтобы не сбрасываться при релизах
  if (url.pathname.includes("/assets/photos/")) {
    event.respondWith(cacheFirst(event.request, MEDIA_CACHE));
    return;
  }

  // Шрифт и бренд-иконки: cache-first из SHELL_CACHE
  if (url.pathname.includes("/assets/")) {
    event.respondWith(cacheFirst(event.request, SHELL_CACHE));
    return;
  }

  // Оболочка (HTML/CSS/JS/manifest): stale-while-revalidate — мгновенное открытие на слабом Wi-Fi
  event.respondWith(
    caches.open(SHELL_CACHE).then((cache) =>
      cache.match(event.request).then((cached) => {
        const networkPromise = fetch(event.request)
          .then((res) => {
            if (res && res.ok) {
              cache.put(event.request, res.clone());
            }
            return res;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }
        return networkPromise.then((res) => res || cache.match("./index.html"));
      })
    )
  );
});
