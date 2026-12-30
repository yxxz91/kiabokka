const CACHE_NAME = "kiabokka-pwa-v42";
const ASSETS = [
  "./",
  "./index.html",
  "./data.js",
  "./guide-data.js",
  "./terms-data.js",
  "./manifest.webmanifest",
  "./lumi.png",
  "./fish.png",
  "./icon-512-r3.png",
  "./icon-192-r3.png",
  "./ai-puffer-icon.png",
  "./fonts/dongle-title.woff2",
  "./fonts/OFL-Dongle.txt"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const netFirst =
    req.mode === "navigate" ||
    url.pathname.endsWith("manifest.webmanifest") ||
    url.pathname.endsWith("index.html") ||
    url.pathname === "/";

  if (netFirst) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((c) => c || caches.match("./index.html"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) =>
      cached ||
      fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
    )
  );
});
