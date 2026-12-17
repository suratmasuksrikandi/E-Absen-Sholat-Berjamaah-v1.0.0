// Service worker E-Absen Sholat — shell di-cache, API GAS tidak pernah di-cache
const V='esb-1.0.0-ebd37a25', SHELL=["./", "css/tw.css", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "index.html", "js/app.js", "manifest.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url); if(r.method!=='GET')return;
  if(/script\.google(usercontent)?\.com$/.test(u.hostname))return;           // API & redirect GAS: langsung ke jaringan
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'||u.pathname.indexOf('/vendor/')>-1||u.hostname==='drive.google.com'||u.hostname.endsWith('googleusercontent.com')){
    e.respondWith(caches.open(V+'-rt').then(async c=>{const m=await c.match(r);const f=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone());return x;}).catch(()=>m);return m||f;}));return;}
  if(u.origin===location.origin){
    if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('index.html')));return;}
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(V).then(ch=>ch.put(r,c));return x;})));}
});
