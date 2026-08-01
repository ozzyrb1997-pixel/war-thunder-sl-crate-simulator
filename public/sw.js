const CACHE_NAME = "wt-sl-simulator-v8";
const MEDIA_CACHE_NAME = "wt-sl-simulator-media-v1";
const APP_SHELL = [
  "/",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/og.png",
  "/simulator-hangar.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME && key !== MEDIA_CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      ),
  );
  self.clients.claim();
});

async function cacheOfflineUrls(urls) {
  const queue = Array.from(new Set(urls.filter((url) => typeof url === "string")));
  const cache = await caches.open(MEDIA_CACHE_NAME);
  let cached = 0;
  let failed = 0;
  let cursor = 0;

  async function worker() {
    while (cursor < queue.length) {
      const url = queue[cursor];
      cursor += 1;
      try {
        const target = new URL(url, self.location.origin);
        const response = await fetch(target.href, {
          mode: target.origin === self.location.origin ? "same-origin" : "no-cors",
          credentials: target.origin === self.location.origin ? "same-origin" : "omit",
          cache: "reload",
        });
        if (!response.ok && response.type !== "opaque") throw new Error("Request failed");
        await cache.put(target.href, response);
        cached += 1;
      } catch {
        failed += 1;
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(6, queue.length) }, () => worker()));
  return { cached, failed };
}

self.addEventListener("message", (event) => {
  if (event.data?.type !== "PREPARE_OFFLINE" || !Array.isArray(event.data.urls)) return;
  const task = cacheOfflineUrls(event.data.urls).then((result) => {
    event.ports[0]?.postMessage(result);
  });
  event.waitUntil(task);
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) {
    event.respondWith(
      caches
        .open(MEDIA_CACHE_NAME)
        .then((cache) => cache.match(event.request).then((cached) => cached || fetch(event.request))),
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          void caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request)),
  );
});
