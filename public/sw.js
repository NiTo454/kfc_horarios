const CACHE_NAME = "turno-shell-v1";
const APP_SHELL_URL = "/";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const response = await fetch(APP_SHELL_URL);
      if (!response.ok) throw new Error("No se pudo guardar la interfaz de Turno.");
      const html = await response.clone().text();
      const staticAssets = Array.from(
        html.matchAll(/(?:src|href)="([^"]*\/_next\/static\/[^"]+)"/g),
        (match) => new URL(match[1], self.location.origin).href,
      );
      const cache = await caches.open(CACHE_NAME);
      await cache.put(APP_SHELL_URL, response);
      await cache.addAll([
        OFFLINE_URL,
        "/turno-icon.svg",
        "/icons/kfc-chicken-192.png",
        "/icons/kfc-chicken-512.png",
        "/icons/icon-192.png",
        "/icons/icon-512.png",
        ...new Set(staticAssets),
      ]);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("turno-shell-") && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/_next/image")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && url.pathname === "/") {
            const copy = response.clone();
            void caches.open(CACHE_NAME).then((cache) => cache.put(APP_SHELL_URL, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(APP_SHELL_URL)) ?? (await caches.match(OFFLINE_URL))),
    );
    return;
  }

  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/turno-icon.svg"
  ) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ??
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              void caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          }),
      ),
    );
  }
});
