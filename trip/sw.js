// Page: newest version first, saved copy when there is no internet. Photos, fonts, icons: saved copy first.
const PAGE='trip-page-2',PHOTOS='trip-photos-1';
const SHELL=['./','font/font.css','font/anybody.woff2','font/anybody-ext.woff2','font/anybody-vi.woff2','font/hanken.woff2','font/hanken-ext.woff2','font/hanken-vi.woff2','icon.svg','icon-180.png','icon-192.png','icon-512.png','site.webmanifest','img/m/bluepond.webp'];
addEventListener('install',e=>e.waitUntil(caches.open(PAGE).then(c=>c.addAll(SHELL)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('trip-')&&n!==PAGE&&n!==PHOTOS).map(n=>caches.delete(n)))).then(async()=>{const c=await caches.open(PHOTOS);for(const r of await c.keys())if(/\/img\/map\/[a-z-]+\.webp$/.test(r.url))await c.delete(r)}).then(()=>clients.claim())));
const any=async u=>{for(const s of ['m','l','s']){const r=await caches.match(u.replace(/\/img\/[sml]\//,`/img/${s}/`));if(r)return r}};
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(q.mode==='navigate'||u.pathname===new URL('./',location).pathname)return e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(PAGE).then(x=>x.put('./',c)))}return r}).catch(()=>caches.match('./')));
 const photo=u.pathname.includes('/img/');
 e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{if(r.ok&&photo){const c=r.clone();e.waitUntil(caches.open(PHOTOS).then(x=>x.put(q,c)))}return r}).catch(async()=>(photo&&await any(q.url))||Response.error())));
});
