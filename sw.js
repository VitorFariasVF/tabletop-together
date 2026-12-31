// Abre do cache (funciona sem internet) e atualiza por trás para a próxima vez.
const C = 'caso-aberto';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'detetive.html', 'manifest.webmanifest', 'icone.png']))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const rede = fetch(e.request).then(async r => { if (r.ok) await (await caches.open(C)).put(e.request, r.clone()); return r; });
  e.waitUntil(rede.catch(() => {}));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || rede));
});
