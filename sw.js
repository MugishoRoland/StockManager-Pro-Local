const CACHE="stockmanager-local-v15";
const FILES=["./","./index.html","./style.css","./app.js","./manifest.json","./icon-192.png","./icon-512.png"];

// Installation : met les fichiers en cache en contournant le cache HTTP (toujours la version la plus récente)
self.addEventListener("install",e=>{
  e.waitUntil(
    caches.open(CACHE)
      .then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:"reload"})).then(r=>{if(!r.ok)throw new Error(f);return c.put(f,r)}))))
      .then(()=>self.skipWaiting())
  );
});

// Activation : supprime les anciens caches et prend le contrôle tout de suite
self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
  );
});

// Avec internet : on prend la version du serveur (et on met à jour le cache). Sans internet : on utilise le cache.
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(
    fetch(new Request(e.request.url,{cache:"no-cache"}))
      .then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
      .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(c=>c||caches.match("./index.html")))
  );
});
