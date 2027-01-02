(function(){
  async function find(){
    for(const k of await caches.keys()){const c=await caches.open(k);const r=await c.match("share-image");if(r)return{c,r}}
    return null;
  }
  const q=new URLSearchParams(location.search).get("share");
  if(q==="fail")setTimeout(()=>alert(msL("Tsy azo ny sary nalefa (lehibe loatra na tsy sary).","Photo reçue impossible (trop lourde ou pas une image).","Could not receive the photo (too large or not an image).")),800);
  let n=0,busy=false;
  const timer=setInterval(async()=>{
    if(++n>1200)return clearInterval(timer);
    if(busy||!TOK||!ME)return;
    busy=true;
    try{
      const f=await find();
      if(!f){if(!q)clearInterval(timer);return}
      clearInterval(timer);
      history.replaceState(null,"",location.pathname);
      const blob=await f.r.blob();
      msOpen();
      await msRefreshList();
      const drop=async()=>{await f.c.delete("share-image");msShut()};
      const rows=msList.filter(x=>x.status==="ok"&&!x.blocked).map(x=>msRow("👤",msName(x),async()=>{
        try{
          const photo=await shPhoto(blob,88000);
          await msCall({id:x.id,photo});
          await drop();
          msOpenConv(x);
        }catch(e){alert(msErr(e))}
      }));
      const url=URL.createObjectURL(blob);
      msSheet(H("img",{src:url,style:"display:block;max-width:100%;max-height:30vh;margin:0 auto 8px"}),
        ...(rows.length?rows:[H("p",{cls:"mu"},ms().empty)]),
        msRow("✖",msL("Aoka ihany","Annuler","Cancel"),drop));
    }catch(e){alert(msErr(e))}
    finally{busy=false}
  },500);
})();
