const CACHE_NAME='som-vix-v16';
const APP_FILES=['./','./index.html','./manifest.json'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 const isPage=event.request.mode==='navigate'||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/');
 event.respondWith(caches.open(CACHE_NAME).then(async cache=>{
  if(isPage){
   try{const fresh=await fetch(event.request,{cache:'no-store'});if(fresh.ok)cache.put(event.request,fresh.clone());return fresh;}
   catch(error){const fallback=await cache.match(event.request)||await cache.match('./index.html');if(fallback)return fallback;throw error;}
  }
  const cached=await cache.match(event.request);
  if(cached)return cached;
  const response=await fetch(event.request);
  if(response.ok)cache.put(event.request,response.clone());
  return response;
 }));
});