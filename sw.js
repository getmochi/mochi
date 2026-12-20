const cacheName='mochi-0146-a',files=['./','./index.html','./manifest.webmanifest','./192.png','./512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(/^mochi-0[0-9]+-a$/.test(key)&&key!==cacheName)await caches.delete(key);await self.clients.claim()})()));
// Prefer a fresh copy, but never wait on a network that does not answer.
// A saved copy opens the app after 2.5 seconds; the fresh one is kept for next time.
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===e.request.url))return;
 e.respondWith((async()=>{
  const c=await caches.open(cacheName),saved=await c.match(e.request);
  const fresh=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r});
  if(!saved)return fresh.catch(()=>Response.error());
  e.waitUntil(fresh.catch(()=>{}));
  return Promise.race([fresh.then(r=>r.ok?r:saved,()=>saved),new Promise(done=>setTimeout(()=>done(saved),2500))])
 })())
});
