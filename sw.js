const VERSION='tarot-sanctuary-v1';
const SHELL=VERSION+'-shell';
const CARDS=VERSION+'-cards';
const BASE=self.registration.scope;
const SHELL_URLS=[BASE, new URL('index.html',BASE).href, new URL('manifest.webmanifest',BASE).href, new URL('icon.svg',BASE).href];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(SHELL);await c.addAll(SHELL_URLS);await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('tarot-sanctuary-')&&k!==SHELL&&k!==CARDS).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);
 if(u.origin!==location.origin)return;
 const prefix=new URL('cards/',BASE).pathname;
 if(u.pathname.startsWith(prefix)){
  event.respondWith((async()=>{
   const cache=await caches.open(CARDS);
   const hit=await cache.match(event.request);
   if(hit)return hit;
   const encoded=u.pathname.slice(prefix.length);
   let filename;try{filename=decodeURIComponent(encoded);}catch{return new Response('Bad card filename',{status:400});}
   const remote='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(filename)+'?width=600';
   try{const response=await fetch(remote,{mode:'no-cors',cache:'force-cache'});await cache.put(event.request,response.clone());return response;}catch{return new Response('Card image is not cached yet. Connect once and download the offline deck.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
  })());
  return;
 }
 if(event.request.mode==='navigate'){
  event.respondWith((async()=>{try{const r=await fetch(event.request);const c=await caches.open(SHELL);c.put(new URL('index.html',BASE).href,r.clone());return r;}catch{return (await caches.match(new URL('index.html',BASE).href))||Response.error();}})());
 }
});
