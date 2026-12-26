const V="aism-v11",SHELL=["./","index.html","manifest.webmanifest","site.css","site.js","img/logo.png","guia.html","como-usar.html","perguntas.html","sobre.html","contacto.html","privacidade.html","termos.html","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
const ok=u.origin===location.origin||u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";if(!ok)return;
e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(h=>{
const n=fetch(r).then(x=>{if(x&&(x.ok||x.type==="opaque"))c.put(r,x.clone());return x}).catch(()=>h||(r.mode==="navigate"?c.match("index.html"):undefined));
return h||n})))});
