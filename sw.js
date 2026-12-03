/* BRIMA HC HOME DEMO · shell local para uso sin conexión. */
const CACHE_NAME = 'brima-hc-home-demo-v0317-shell-20261202';
const SHELL_FILES = [
  './','./index.html','./offline.html','./css/styles.css','./js/app.js',
  './js/demo-firebase.js','./manifest.webmanifest','./favicon.ico','./favicon.svg',
  './icons/brima-192.png','./icons/brima-512.png','./icons/apple-touch-icon.png'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);await cache.addAll(SHELL_FILES);await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>(key.startsWith('brima-hc-home-demo-')||key==='brima-hc-home-demo-v1')&&key!==CACHE_NAME).map(key=>caches.delete(key)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET')return;const url=new URL(request.url);if(url.origin!==self.location.origin)return;if(request.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(request);if(response&&response.ok){const cache=await caches.open(CACHE_NAME);await cache.put('./index.html',response.clone());}return response;}catch(error){return (await caches.match(new URL('./index.html',self.registration.scope)))||(await caches.match(new URL('./offline.html',self.registration.scope)))||Response.error();}})());return;}event.respondWith((async()=>{const cached=await caches.match(request);if(cached)return cached;const response=await fetch(request);if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put(request,response.clone()).catch(()=>{});}return response;})().catch(async()=>await caches.match(request)||Response.error()));});
