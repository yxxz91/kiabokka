const CACHE_NAME = "kiabokka-pwa-v47";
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
  "./images/tank-sprites/guppy.png",
  "./images/tank-sprites/greenpuffer.png",
  "./fonts/dongle-title.woff2",
  "./fonts/dongle-label.woff2",
  "./fonts/OFL-Dongle.txt"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // 설치 시에는 브라우저 HTTP 캐시를 건너뛰고 새 파일을 받는다(버전 올린 직후 옛 파일이 캐시에 남는 것 방지)
      cache.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" })))
    )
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

// ===== v45: Web Push 알림 =====
// push-tick 함수가 보내는 JSON: { title, body, url, tag }
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    try { data = { body: event.data ? event.data.text() : "" }; } catch (e2) { data = {}; }
  }
  const title = data.title || "🔔 키아보까 알림";
  const options = {
    body: data.body || "돌봄 루틴 시간이에요! 다 하고 나면 키아보까에 콕 체크해 주세요 🫧",
    icon: "./icon-192-r3.png",
    badge: "./icon-192-r3.png",
    tag: data.tag || "kiabokka-alarm",
    data: { url: data.url || "./#alarms" },
    vibrate: [80, 40, 80]
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

// 알림을 누르면 키아보까 창을 열거나 포커스하고 알림 탭(#alarms)으로 보낸다
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const rawUrl = (event.notification.data && event.notification.data.url) || "./#alarms";
  let targetUrl;
  try {
    targetUrl = new URL(rawUrl, self.registration.scope).href;
  } catch (e) {
    targetUrl = self.registration.scope + "#alarms";
  }
  event.waitUntil((async () => {
    const clientList = await clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of clientList) {
      if (client.url && client.url.indexOf(self.registration.scope) === 0) {
        try { await client.focus(); } catch (e) {}
        if (client.url === targetUrl) return;
        // 이미 알림 탭(#alarms)이 열려 있으면 새로고침하지 않고 그대로 포커스만
        if (targetUrl.indexOf("#alarms") !== -1 && client.url.indexOf("#alarms") !== -1) return;
        if ("navigate" in client) {
          try { await client.navigate(targetUrl); return; } catch (e) {}
        }
        try { client.postMessage({ type: "kiabokka-open-alarms", url: targetUrl }); } catch (e) {}
        return;
      }
    }
    await clients.openWindow(targetUrl);
  })());
});
