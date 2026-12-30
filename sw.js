const C='cajas-1',F=['./','manifest.webmanifest','icono-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cajas-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// responde con lo guardado y actualiza por detr\u00e1s para la pr\u00f3xima vez
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(async c=>{const g=await c.match(e.request,{ignoreSearch:true}),r=fetch(e.request).then(x=>{if(x.ok)c.put(e.request,x.clone());return x});if(g){e.waitUntil(r.catch(()=>{}));return g}return r}))});
