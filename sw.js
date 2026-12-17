// يجعل النظام يعمل بدون إنترنت بعد أول فتح. غيّر رقم الإصدار عند كل تحديث لـ index.html
const CACHE='phone-shop-v18';
const FILES=['./','index.html','manifest.webmanifest','favicon.ico','favicon-16.png','favicon-32.png','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png','tac.json','fonts/plex-ar-400.woff2','fonts/plex-ar-500.woff2','fonts/plex-ar-700.woff2','fonts/plex-la-400.woff2','fonts/plex-la-500.woff2','fonts/plex-la-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
// يحذف نسخه القديمة فقط: النطاق نفسه (mohamedsadig73-dotcom.github.io) يضم تطبيقات أخرى مثل رَحْل لها ذاكراتها
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('phone-shop-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // لا نتدخل في طلبات السحابة
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(()=>null);
    return hit||(await net)||c.match('index.html');
  }));
});
