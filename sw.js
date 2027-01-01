// ARO: aseho avy hatrany ny dika voatahiry, dia havaozina any aoriana
const V="aro-1.1.4.0-r32",F=["./","./index.html","./jeux.js","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method==="POST"&&u.pathname.endsWith("/share-target")){e.respondWith((async()=>{const f=await r.formData();const file=f.get("sary");if(file&&file.size&&file.size<=10485760&&/^image\//.test(file.type)){const c=await caches.open(V);await c.put("share-image",new Response(file,{headers:{"Content-Type":file.type||"image/jpeg"}}))}return Response.redirect("./index.html?share=1",303)})());return}
  if(r.method!=="GET"||u.origin!==location.origin||r.headers.has("range"))return;
  if(u.pathname.endsWith("/version.json"))return;
  if(u.pathname.endsWith(".apk"))return;
  const page=r.mode==="navigate";
  const net=fetch(r.url,{cache:"no-cache",credentials:"same-origin"}).then(async x=>{
    if(x.status===200&&!x.redirected){const c=await caches.open(V);await c.put(page?u.origin+u.pathname:r,x.clone())}
    return x});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:page})).then(m=>m||net.catch(async()=>{
    const f=page&&await caches.match("./index.html");return f||Response.error()})));
});
