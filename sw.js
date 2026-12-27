// Volki'nin tamamını telefona kaydeder
const S='volki-48ecdcf64e',D=["./", "alev.webp", "app.js", "ayi.js", "ayi.webp", "cevrimdisi.js", "data.js", "derinlik.png", "gok.webp", "ikon-180.png", "ikon-192.png", "ikon-512.png", "ikon-maske-512.png", "kur.js", "stage.js", "three.min.js", "uygulama.webmanifest", "yerel.js", "yuz.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(S).then(c=>c.addAll(D.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('volki-')&&x!==S).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(S).then(c=>e.request.mode==='navigate'?c.match('./'):c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
