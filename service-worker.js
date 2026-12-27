const CACHE_VERSION = "joes-tech-v8";
const CORE_ASSETS = [
  "./",
  "./assets/css/main.css",
  "./assets/css/tokens-base.css",
  "./assets/css/ambient-effects.css",
  "./assets/css/navigation-layout.css",
  "./assets/css/page-sections.css",
  "./assets/css/project-effects.css",
  "./assets/css/consultancy-pages.css",
  "./assets/css/portfolio-filters.css",
  "./assets/css/contact-responsive.css",
  "./assets/js/main.js",
  "./assets/js/project-planner.js",
  "./assets/js/portfolio-filters.js",
  "./assets/css/cookie-consent.css",
  "./assets/js/cookie-consent.js",
  "./assets/js/modules/ambient-effects.js",
  "./assets/js/modules/scroll-progress.js",
  "./assets/js/modules/site-utils.js",
  "./assets/js/modules/project-gallery.js",
  "./assets/js/modules/project-reveal.js",
  "./site-images/logo.png",
  "./site-images/image1.webp",
  "./site-images/image2.webp"
];

async function cacheSuccessfulResponse(cache, request, response) {
  if (response && response.ok && (response.type === "basic" || response.type === "default")) {
    await cache.put(request, response.clone());
  }
  return response;
}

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
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_VERSION);
      const scopePath = new URL(self.registration.scope).pathname;
      const requestPath = url.pathname;
      const isHomePage = requestPath === scopePath || requestPath === `${scopePath}index.html`;
      const cacheKey = isHomePage ? "./" : request;
      const cachedPage = await cache.match(cacheKey);
      const networkUpdate = fetch(request)
        .then((response) => cacheSuccessfulResponse(cache, cacheKey, response))
        .catch(() => null);

      // Serve only the matching page from cache; never substitute the homepage for another route.
      if (cachedPage) {
        event.waitUntil(networkUpdate);
        return cachedPage;
      }

      return (await networkUpdate) || Response.error();
    })());
    return;
  }

  const isStaticAsset = /\.(?:css|js|mjs|png|jpe?g|webp|svg|woff2?|ttf|ico)$/i.test(url.pathname);
  if (!isStaticAsset) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cachedAsset = await cache.match(request);

    if (cachedAsset) {
      // Return cached CSS/JS/images without waiting for the network.
      event.waitUntil(
        fetch(request)
          .then((response) => cacheSuccessfulResponse(cache, request, response))
          .catch(() => null)
      );
      return cachedAsset;
    }

    try {
      return await cacheSuccessfulResponse(cache, request, await fetch(request));
    } catch {
      return Response.error();
    }
  })());
});
