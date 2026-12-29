// Gör spelet spelbart utan nät. Hämtar nytt från nätet när det går, annars från cachen.
const V='stavskogen-50745da5',F=["./", "andika-700.woff2", "apple-touch-icon.png", "bilder.js", "fredoka-500.woff2", "fredoka-600.woff2", "fredoka-700.woff2", "ikon-192.png", "ikon-512.png", "ikon-mask-512.png", "index.html", "manifest.webmanifest", "rost.mp3"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('stavskogen-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
