const C='prompter-19',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(Promise.all(['prompter-1','prompter-2','prompter-3','prompter-4','prompter-5','prompter-6','prompter-7','prompter-8','prompter-9','prompter-10','prompter-11','prompter-12','prompter-13','prompter-14','prompter-15','prompter-16','prompter-17','prompter-18'].map(x=>caches.delete(x))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
