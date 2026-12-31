// opens instantly and still works with no signal. Always asks for the newest version first.
const C='swishful-1';self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('office.html')||u.pathname.endsWith('.mp4'))return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(k=>k.put(r.mode==='navigate'?'./':r,c))}return x}).catch(()=>caches.match(r.mode==='navigate'?'./':r)))});
