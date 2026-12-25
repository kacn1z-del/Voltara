// Permite abrir Voltara sin internet. La página se pide siempre primero a la red, para no
// quedarse en una versión vieja; los archivos con nombre único sí se leen de la caché.
const CACHE='voltara-1';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE),r=await fetch('./',{cache:'no-store'}),html=await r.clone().text();
    await c.put('./',r);
    await Promise.allSettled([...html.matchAll(/(?:src|href)="([^"]*assets\/[^"]+)"/g)].map(m=>c.add(m[1])));
  })());
});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate'&&u.origin===location.origin){
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('./',copy)));}return r;}).catch(async()=>await caches.match('./')||Response.error()));
  }else if((u.origin===location.origin&&u.pathname.includes('/assets/'))||u.hostname.endsWith('gstatic.com')||u.hostname==='fonts.googleapis.com'){
    e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(async c=>{await c.put(e.request,copy);const ks=await c.keys();if(ks.length>90)await Promise.all(ks.slice(1,30).map(k=>c.delete(k)));}));}return r;})));
  }
});
