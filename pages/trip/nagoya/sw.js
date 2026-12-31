const C='nagoya-ef1c204f27',F=['./','icon.png','icon-192.png','off.txt','s/0-0.mp3','s/0-1.mp3','s/0-2.mp3','s/0-3.mp3','s/0-4.mp3','s/0-5.mp3','s/1-0.mp3','s/1-1.mp3','s/1-10.mp3','s/1-2.mp3','s/1-3.mp3','s/1-4.mp3','s/1-5.mp3','s/1-6.mp3','s/1-7.mp3','s/1-8.mp3','s/1-9.mp3','s/2-0.mp3','s/2-1.mp3','s/2-2.mp3','s/2-3.mp3','s/2-4.mp3','s/3-0.mp3','s/3-1.mp3','s/3-2.mp3','s/3-3.mp3','s/3-4.mp3','s/4-0.mp3','s/4-1.mp3','s/4-2.mp3','s/4-3.mp3','s/4-4.mp3','s/4-5.mp3','s/4-6.mp3'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nagoya-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const nav=e.request.mode==='navigate';
e.respondWith(fetch(e.request).then(r=>{if(nav&&r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match(nav?'./':e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
