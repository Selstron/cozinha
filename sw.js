// Guarda a app no tablet para funcionar sem internet.
// Com rede: vai buscar a versão mais recente (até 3 s). Sem rede ou rede lenta: usa a cópia guardada.
// As fotos ficam numa cache à parte e só se descarregam uma vez.
const CACHE='cozinha-v6', FOTOS='cozinha-fotos';
const FILES=['./','./index.html','./recipes.js','./recipes2.js','./recipes3.js','./recipes4.js','./photos.js','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&x!==FOTOS).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin)return;
  if(url.pathname.includes('/img/')){
    e.respondWith(caches.open(FOTOS).then(async c=>{const hit=await c.match(req,{ignoreSearch:true});if(hit)return hit;
      const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r}));
    return;
  }
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const hit=await cache.match(req,{ignoreSearch:true});
    const net=fetch(req,{cache:'no-cache'}).then(r=>{if(r.ok)cache.put(req,r.clone());return r});
    if(!hit)return net;
    const timeout=new Promise(res=>setTimeout(()=>res(hit),3000));
    return Promise.race([net.catch(()=>hit),timeout]);
  })());
});
