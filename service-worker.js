const CACHE_VERSION = "joes-tech-v3";
const CORE_ASSETS = [
  "./",
  "./assets/css/main.css",
  "./assets/css/tokens-base.css",
  "./assets/css/ambient-effects.css",
  "./assets/css/navigation-layout.css",
  "./assets/css/page-sections.css",
  "./assets/css/project-effects.css",
  "./assets/css/contact-responsive.css",
  "./assets/js/main.js",
  "./assets/js/modules/ambient-effects.js",
  "./assets/js/modules/site-utils.js",
  "./assets/js/modules/project-gallery.js",
  "./assets/js/modules/project-reveal.js",
  "./site-images/logo.png",
  "./site-images/image1.webp",
  "./site-images/image2.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("joes-tech-") && key !== CACHE_VERSION)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put("./", copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || (await caches.match("./")))
    );
    return;
  }

  const isStaticAsset = /\.(?:css|js|mjs|png|jpe?g|webp|svg|woff2?|ttf|ico)$/i.test(url.pathname);
  if (!isStaticAsset) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkUpdate = fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
        }
        return response;
      });
      return cached || networkUpdate.catch(() => caches.match("./"));
    })
  );
});
