// Önce internet (hep güncel olsun), yoksa saklanan kopya
const C='nobet-takvimi',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','nunito-latin.woff2','nunito-latin-ext.woff2','ocak-2027-nobet.ics'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(async()=>await caches.match(q,{ignoreSearch:true})||(q.mode==='navigate'?caches.match('./'):Response.error())))});
