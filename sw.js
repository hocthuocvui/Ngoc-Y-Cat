const CACHE='ngoc-y-cac-v1.6.0';
const SHELL=['./','./index.html','./style.css?v=1.4.6','./manifest.webmanifest','./js/app.js?v=1.6.0','./js/routes.js?v=1.6.0','./js/model.js?v=1.6.0','./js/store.js?v=1.5.0'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ngoc-y-cac-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),scope=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 e.respondWith((async()=>{const cache=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok)cache.put(e.request,r.clone()).catch(()=>{});return r}catch{
  const hit=await cache.match(e.request);if(hit)return hit;
  if(e.request.mode==='navigate'&&u.pathname===scope.pathname){const shell=await cache.match('./index.html');if(shell)return shell}
  return new Response('Trang này chưa được lưu ngoại tuyến. Vui lòng kết nối mạng.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
 }})());
});

