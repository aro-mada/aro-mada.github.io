// ARO service worker — version tsy miova
const V="aro-cache-r43";
const F=["./","./index.html","./jeux.js","./share.js","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];

self.addEventListener("install",e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(V);
    await Promise.all(F.map(u=>fetch(new Request(u,{cache:"reload"})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});

// Manampy share.js ao amin'ny pejy ARO
async function withShare(resp){
  const t=await resp.text();
  const html=t.includes("share.js")||!t.includes("</body>")?t:t.replace("</body>",'<script src="share.js"></script></body>');
  return new Response(html,{status:200,headers:{"Content-Type":"text/html; charset=utf-8"}});
}

async function handleShare(r){
  let ok=false;
  try{
    const f=await r.formData();
    const file=f.get("sary");
    const isImg=!!file&&!!file.size&&(/^image\//.test(file.type||"")||/\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name||""));
    if(isImg&&file.size<=30*1048576){
      const c=await caches.open(V);
      await c.put("share-image",new Response(file,{headers:{"Content-Type":file.type||"image/jpeg"}}));
      ok=true;
    }
  }catch(err){}
  return Response.redirect(new URL("./index.html?share="+(ok?"1":"fail"),self.registration.scope).href,303);
}

self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method==="POST"&&u.pathname.endsWith("/share-target")){e.respondWith(handleShare(r));return}
  if(r.method!=="GET"||u.origin!==location.origin||r.headers.has("range"))return;
  if(u.pathname.endsWith("/version.json"))return;
  if(u.pathname.endsWith(".apk"))return;
  const page=r.mode==="navigate";

  if(page&&(u.pathname.endsWith("/")||u.pathname.endsWith("/index.html"))){
    e.respondWith((async()=>{
      try{
        const x=await fetch(r.url,{cache:"no-cache",credentials:"same-origin"});
        if(x.status===200){const c=await caches.open(V);await c.put("./index.html",x.clone())}
        return withShare(x);
      }catch(err){
        const m=await caches.match("./index.html");
        return m?withShare(m):Response.error();
      }
    })());
    return;
  }

  const net=fetch(r.url,{cache:"no-cache",credentials:"same-origin"}).then(async x=>{
    if(x.status===200&&!x.redirected){const c=await caches.open(V);await c.put(page?u.origin+u.pathname:r,x.clone())}
    return x});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:page})).then(m=>m||net.catch(async()=>{
    const f=page&&await caches.match("./index.html");return f||Response.error()})));
});
