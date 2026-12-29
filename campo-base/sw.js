// Abre sin internet. Con conexión, siempre busca primero la versión más nueva.
const C = "campo-base-v12", BASE = ["./", "ej.js", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(BASE))); self.skipWaiting(); });
// Solo limpia sus propias copias: las de ATLAS viven en el mismo dominio y no se tocan.
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("campo-base-") && x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !(u.origin === location.origin || /^fonts\./.test(u.hostname))) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const x = r.clone(); caches.open(C).then(c => c.put(e.request, x)); } return r; })
    .catch(() => caches.open(C).then(async c => (await c.match(e.request)) || (e.request.mode === "navigate" ? c.match("./") : Response.error()))));
});
