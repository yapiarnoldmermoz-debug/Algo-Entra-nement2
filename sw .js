// Réseau d'abord (tes mises à jour arrivent), copie locale si hors ligne
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok||r.type==='opaque'){const c=r.clone();caches.open('algo').then(k=>k.put(e.request,c));}
    return r;
  }).catch(()=>caches.match(e.request)));
});
