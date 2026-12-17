const cacheName='mochi-0138-a',files=['./','./index.html','./manifest.webmanifest','./192.png','./512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(/^mochi-0[0-9]+-a$/.test(key)&&key!==cacheName)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===e.request.url))return;
 e.respondWith((async()=>{
  const c=await caches.open(cacheName);
  try{
   const r=await fetch(e.request,{cache:'no-cache'});
   if(r.ok){await c.put(e.request,r.clone());return r}
   return (await c.match(e.request))||r
  }catch{return (await c.match(e.request))||Response.error()}
 })())
});
