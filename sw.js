// Pomi: works offline. Newest version from the network, saved copy when there is no connection.
const C='pomi-10.0',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','favicon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>0)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n.startsWith('pomi')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(u.search.indexOf('ppv=')>=0){e.respondWith(fetch(r,{cache:'no-store'}));return}
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('index.html');const net=fetch(r).then(q=>{if(q.ok)c.put('index.html',q.clone());return q});if(!old)return net;return Promise.race([net,new Promise(k=>setTimeout(()=>k(null),5000))]).then(q=>q&&q.ok?q:old).catch(()=>old)})());return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(q=>q||fetch(r).then(a=>{if(a.ok&&/\.(png|jpg|webmanifest|json)$/.test(u.pathname)){const b=a.clone();caches.open(C).then(c=>c.put(r,b))}return a})))});
