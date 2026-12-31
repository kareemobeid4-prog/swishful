// opens instantly and still works with no signal. Always asks for the newest version first.
const C='swishful-2';self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const at=(r,u)=>r.mode==='navigate'&&new URL('./',location).pathname===u.pathname?'./':u.origin+u.pathname;
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('office.html')||u.pathname.endsWith('.mp4'))return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(k=>k.put(at(r,u),c))}return x}).catch(()=>caches.match(at(r,u))))});
