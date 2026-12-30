const C='cajas-2',F=['./','manifest.webmanifest','icono-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cajas-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// primero la red, para ver siempre la última versión; si tarda o no hay, lo guardado
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(async c=>{const r=fetch(e.request).then(async x=>{if(x.ok)await c.put(e.request.mode==='navigate'?'./':e.request,x.clone());return x});
const g=await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true});if(!g)return r;e.waitUntil(r.catch(()=>{}));
return Promise.race([r.catch(()=>g),new Promise(ok=>setTimeout(()=>ok(g),2500))])}))});
