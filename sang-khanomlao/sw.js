const V='wh-1.1.0';
const CORE=['./','./manifest.webmanifest','./icons/icon_app.svg','./icons/app192.png',
'./icons/icon_product.svg','./icons/icon_issue.svg','./icons/icon_receive.svg','./icons/icon_return.svg',
'./icons/icon_stock.svg','./icons/icon_report.svg','./icons/icon_history.svg','./icons/icon_settings.svg','./icons/icon_scan.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).catch(()=>{})).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.pathname.startsWith('/rest/')||u.pathname.includes('/rest/v1/'))return;
 e.respondWith(caches.match(e.request).then(hit=>{
  const net=fetch(e.request).then(r=>{
   if(r&&r.status===200&&(u.origin===location.origin||u.hostname.indexOf('fonts.')>-1)){
    const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));}
   return r;}).catch(()=>hit||caches.match('./'));
  return hit||net;}));
});
