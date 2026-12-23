const key='panel-chat11-static-1';
const files=['./','./index.html','./manifest.webmanifest','./app-icon.png'].map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!files.includes(event.request.url))return;
 event.respondWith((async()=>{let cache=await caches.open(key);
 try{let r=await fetch(event.request);if(r.ok)await cache.put(event.request,r.clone());return r}
 catch{ return (await cache.match(event.request))||Response.error() }})())
});
