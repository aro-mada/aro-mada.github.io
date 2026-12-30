/* ARO Jeux — 22 jeux (entraînement, sans points) */
(function(){
/* Fitaovana manokana: ireo ao amin'ny index.html dia mihidy ao anaty (function(){...}) ka tsy hita avy eto */
const H=(tag,p,...kids)=>{const e=document.createElement(tag);
  if(p)for(const k in p){const v=p[k];
    if(k==="on")for(const ev in v)e.addEventListener(ev,v[ev]);
    else if(k==="cls")e.className=v;
    else if(v!=null)e.setAttribute(k,v);}
  e.append(...kids.flat().filter(c=>c!=null&&c!==false));
  return e};
const msL=(mg,fr,en)=>{const l=typeof LANG==="string"?LANG:"mg";return l==="fr"?fr:l==="en"?en:mg};
const uiBtn=(t,fn)=>H("button",{style:"width:100%;margin:8px 0 0;padding:13px;text-align:left;border:0;border-radius:14px;box-shadow:none;background:#e9ebf2!important;color:#0f172a!important",on:{click:fn}},t);
const uiPage=()=>H("div",{cls:"ui-page",style:"position:fixed;inset:0;z-index:9060;overflow:auto;background:#fff;color:#0f172a;padding:16px"});
const T=(mg,fr,en)=>msL(mg,fr,en);
const rnd=n=>Math.floor(Math.random()*n);
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const BT="width:auto;margin:0;padding:14px 8px;border:0;border-radius:14px;box-shadow:none;background:#e9ebf2!important;color:#0f172a!important;font-size:18px;font-weight:700";
const btn=(t,fn)=>H("button",{style:BT,on:{click:fn}},t);
const grid=(n,...k)=>H("div",{style:"display:grid;grid-template-columns:repeat("+n+",1fr);gap:8px;margin-top:12px"},...k);
const title=t=>H("div",{style:"font-size:22px;font-weight:800;text-align:center;margin:18px 0"},t);
let box,body,atMenu=true;
const show=(...k)=>{atMenu=false;body.replaceChildren(...k)};
const again=fn=>H("div",null,grid(2,btn("🔁 "+T("Avereno","Rejouer","Play again"),fn),btn("🎮 "+T("Lalao","Jeux","Games"),menu)));

function calcul(){
  const level=(name,max,ops)=>uiBtn(name,()=>{
    let n=0,ok=0;
    const next=()=>{
      if(n===10)return show(title(ok+" / 10"),again(calcul));
      const op=ops[rnd(ops.length)];let a=1+rnd(max),b=1+rnd(max);
      if(op==="-"&&b>a)[a,b]=[b,a];
      if(op==="×"){a=2+rnd(11);b=2+rnd(11)}
      const r=op==="+"?a+b:op==="-"?a-b:a*b;
      const set=new Set([r]);while(set.size<4)set.add(Math.max(0,r+rnd(11)-5));
      n++;
      show(H("div",null,n+" / 10"),title(a+" "+op+" "+b+" = ?"),grid(2,...mix([...set]).map(v=>btn(String(v),()=>{if(v===r)ok++;next()}))));
    };next();
  });
  show(title(T("Sokajin-taona","Catégorie d'âge","Age group")),
    level(T("Ankizy","Enfants","Children"),10,["+","-"]),
    level(T("Tanora","Jeunes","Teens"),50,["+","-","×"]),
    level(T("Olon-dehibe","Adultes","Adults"),500,["+","-","×"]));
}

function memoire(){
  const cards=mix([..."🐶🐱🐘🦋🌺🍌🚗⚽"].flatMap(x=>[x,x]));
  let open=[],moves=0,found=0,lock=false;
  const info=title(T("Fihetsika","Coups","Moves")+": 0");
  const els=cards.map(c=>{const el=btn("❓",()=>{
    if(lock||el.textContent!=="❓")return;
    el.textContent=c;open.push(el);
    if(open.length<2)return;
    moves++;info.textContent=T("Fihetsika","Coups","Moves")+": "+moves;
    const [a,b]=open;open=[];
    if(a.textContent===b.textContent){if(++found===8)body.append(again(memoire));return}
    lock=true;setTimeout(()=>{a.textContent=b.textContent="❓";lock=false},800);
  });return el});
  show(info,grid(4,...els));
}

function pendu(){
  const W=T("TRANO SEKOLY RENIRANO TENDROMBOHITRA FIANAKAVIANA BOKY VARY LAKANA","MAISON ECOLE RIVIERE MONTAGNE FAMILLE LIVRE SOLEIL JARDIN","HOUSE SCHOOL RIVER MOUNTAIN FAMILY BOOK GARDEN PLANET").split(" ");
  const w=W[rnd(W.length)],used=new Set();let err=0;
  const word=title(""),info=H("div",{style:"text-align:center"});
  const keys=[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(l=>btn(l,e=>{
    const k=e.currentTarget;if(k.disabled||err>=6)return;
    k.disabled=true;k.style.opacity=".3";used.add(l);if(!w.includes(l))err++;draw();
  }));
  const draw=()=>{
    const win=[...w].every(l=>used.has(l));
    word.textContent=[...w].map(l=>used.has(l)||err>=6?l:"_").join(" ");
    info.textContent=win?"🎉 "+T("Nandresy!","Gagné !","You win!"):err>=6?"😢 "+T("Resy","Perdu","You lose"):"❤️ ".repeat(6-err);
    if(win||err>=6){err=6;body.append(again(pendu))}
  };
  show(word,info,grid(6,...keys));draw();
}

function vraiFaux(){
  const Q=mix([
    [1,"Antananarivo no renivohitr'i Madagasikara.","Antananarivo est la capitale de Madagascar.","Antananarivo is the capital of Madagascar."],
    [1,"Ao amin'ny Ranomasimbe Indianina i Madagasikara.","Madagascar est dans l'océan Indien.","Madagascar is in the Indian Ocean."],
    [0,"Manana tongotra 6 ny hala.","Une araignée a 6 pattes.","A spider has 6 legs."],
    [0,"Ny masoandro no mihodina manodidina ny tany.","Le Soleil tourne autour de la Terre.","The Sun orbits the Earth."],
    [0,"Trondro ny trozona.","La baleine est un poisson.","A whale is a fish."],
    [1,"Mangotraka amin'ny 100 °C ny rano eo amin'ny haavon'ny ranomasina.","Au niveau de la mer, l'eau bout à 100 °C.","At sea level, water boils at 100 °C."],
    [0,"Ao Azia ny renirano Nil.","Le Nil est en Asie.","The Nile is in Asia."],
    [0,"Manana lafiny 4 ny telolafy.","Un triangle a 4 côtés.","A triangle has 4 sides."]]);
  let i=0,ok=0;
  const next=()=>{
    if(i===Q.length)return show(title(ok+" / "+Q.length),again(vraiFaux));
    const [r,...t]=Q[i++];
    const answer=v=>{const good=v===r;if(good)ok++;show(title(good?"✅ "+T("Marina ny valinao","Bonne réponse","Correct"):"❌ "+T("Diso ny valinao","Mauvaise réponse","Wrong")),H("p",{style:"text-align:center"},T(...t)+" → "+(r?T("MARINA","VRAI","TRUE"):T("DISO","FAUX","FALSE"))),grid(1,btn("➡️",next)))};
    show(title(T(...t)),grid(2,btn(T("Marina","Vrai","True"),()=>answer(1)),btn(T("Diso","Faux","False"),()=>answer(0))));
  };next();
}

function ppc(){
  let me=0,pc=0;const E=["✊","✋","✌️"];
  const score=title("0 - 0"),res=title("");
  show(score,grid(3,...E.map((x,i)=>btn(x,()=>{
    const j=rnd(3),d=(i-j+3)%3;if(d===1)me++;if(d===2)pc++;
    score.textContent=me+" - "+pc;
    res.textContent=x+" / "+E[j]+" : "+(d===0?T("Sahala","Égalité","Draw"):d===1?T("Nandresy","Gagné","You win"):T("Resy","Perdu","You lose"));
  }))),res);
}

const L=s=>{const a=String(s).split("|");return a.length<3?a[0]:T(...a)};
const msg=()=>H("div",{style:"text-align:center;font-weight:700;margin-top:10px"});
const end=fn=>body.append(again(fn));
/* quiz: [question, bonne réponse, 3 fausses] */
function ask(list,self,shuffle=true){
  const Q=shuffle?mix([...list]):list;let i=0,ok=0;
  const next=()=>{
    if(i===Q.length)return show(title(ok+" / "+Q.length),again(self));
    const [q,r,...w]=Q[i++],m=msg();let done=false;
    show(H("div",null,i+" / "+Q.length),title(L(q)),grid(1,...mix([r,...w]).map(v=>btn(L(v),()=>{if(done)return;done=true;if(v===r)ok++;m.textContent=(v===r?"✅ ":"❌ ")+L(r);body.append(grid(1,btn("➡️",next)))}))),m);
  };next();
}
const QZ=[
 ["7 × 8 = ?","56","54","64","48"],
 ["Firy ny volana ao anatin'ny taona?|Combien de mois dans une année ?|How many months in a year?","12","10","11","13"],
 ["Planeta akaiky indrindra ny masoandro?|Planète la plus proche du Soleil ?|Closest planet to the Sun?","Mercure","Vénus","Mars","Jupiter"],
 ["Ranomasina be indrindra?|Le plus grand océan ?|Largest ocean?","Pacifique","Atlantique","Indien|Indien|Indian","Arctique|Arctique|Arctic"],
 ["Gazy inona no fohin'ny zavamaniry?|Quel gaz les plantes absorbent-elles ?|Which gas do plants absorb?","CO₂","O₂","H₂","He"]];
const DV=[
 ["Manana nify fa tsy misakafo.|J'ai des dents mais je ne mange pas.|I have teeth but never eat.","Fiogo|Peigne|Comb","Alika|Chien|Dog","Vava|Bouche|Mouth","Sotro|Cuillère|Spoon"],
 ["Arakaraka ny isintonana azy no ihalehibeazany.|Plus on m'en retire, plus je grandis.|The more you take, the bigger I get.","Lavaka|Un trou|A hole","Vato|Pierre|Stone","Hazo|Arbre|Tree","Boky|Livre|Book"],
 ["Manana tanana fa tsy afaka mitehaka.|J'ai des aiguilles et je donne l'heure.|I have hands but cannot clap.","Famantaranandro|Horloge|Clock","Seza|Chaise|Chair","Trano|Maison|House","Lakana|Pirogue|Canoe"]];
const PR=[["2 + 3","5","4","6","7"],["12 × 12","144","124","132","154"],["√169","13","11","12","14"],["15 % × 200","30","15","35","20"],["2¹⁰","1024","512","1000","2048"]];
const PAYS=[["🇲🇬","Madagasikara|Madagascar|Madagascar"],["🇫🇷","Frantsa|France|France"],["🇯🇵","Japana|Japon|Japan"],["🇧🇷","Brezila|Brésil|Brazil"],["🇰🇪","Kenya"],["🇨🇦","Kanada|Canada|Canada"],["🇮🇳","India|Inde|India"],["🇪🇬","Ejipta|Égypte|Egypt"]];
const IMG=[["🐘","Elefanta|Éléphant|Elephant"],["🦒","Zirafy|Girafe|Giraffe"],["🌋","Volkano|Volcan|Volcano"],["🍍","Mananasy|Ananas|Pineapple"],["🚲","Bisikileta|Vélo|Bicycle"],["🐢","Sokatra|Tortue|Turtle"],["🌵","Raketa|Cactus|Cactus"],["⛵","Sambo lay|Voilier|Sailboat"]];
const fromPairs=P=>P.map(([e,n])=>[e,n,...mix(P.filter(p=>p[1]!==n)).slice(0,3).map(p=>p[1])]);
const AS=[["🐝","🍯","🥛","🧀","🥚"],["🐄","🥛","🍯","🥚","🧶"],["🔑","🔒","📕","🍽️","🛏️"],["🌧️","☂️","🕶️","🩴","🔦"],["✏️","📓","🍳","🔨","🧵"],["🐔","🥚","🥛","🍯","🧀"]];
const GEO=[["🇯🇵","Tokyo","Kyoto","Osaka","Séoul"],["🇰🇪","Nairobi","Mombasa","Lagos","Kampala"],["🇦🇺","Canberra","Sydney","Melbourne","Perth"],["🇨🇦","Ottawa","Toronto","Montréal","Vancouver"],["🇧🇷","Brasilia","Rio","São Paulo","Salvador"],["Tendrombohitra avo indrindra eto Madagasikara?|Plus haut sommet de Madagascar ?|Highest peak in Madagascar?","Maromokotro","Andringitra","Ankaratra","Marojejy"],["Renirano lava indrindra eto Madagasikara?|Plus long fleuve de Madagascar ?|Longest river in Madagascar?","Mangoky","Ikopa","Onilahy","Mananara"]];
const QUI=[["🐾 Madagasikara · hazo · rambo misy tsipika|Madagascar · arbres · queue rayée|Madagascar · trees · ringed tail","Maki catta","Fosa","Tenrec","Aye-aye"],["🔎 Lava tenda · Afrika · tasy|Long cou · Afrique · taches|Long neck · Africa · spots","Zirafy|Girafe|Giraffe","Zebra|Zèbre|Zebra","Liona|Lion|Lion","Rameva|Chameau|Camel"],["🔎 Misidina · alina · mandry mivadika|Vole · nuit · dort la tête en bas|Flies · night · sleeps upside down","Ramanavy|Chauve-souris|Bat","Vorondolo|Hibou|Owl","Lolo|Papillon|Butterfly","Voromahery|Aigle|Eagle"]];
function suite(){const Q=[];for(let k=0;k<6;k++){const a=1+rnd(9),d=2+rnd(5),g=k%2,s=[0,1,2,3,4].map(i=>g?a*2**i:a+d*i),r=s[4];Q.push([s.slice(0,4).join(", ")+", ?",""+r,""+(r+1),""+(r-d),""+(r+d+1)])}ask(Q,suite)}
function casse(){const Q=[];for(let k=0;k<5;k++){const a=2+rnd(8),b=2+rnd(8);Q.push(["🍎+🍎 = "+2*a+" , 🍎+🍌 = "+(a+b)+" , 🍌 = ?",""+b,""+(b+1),""+(b+a),""+(b+11)])}ask(Q,casse)}
function melange(){
  const w=mix(T("TRANO SEKOLY RENIRANO LAKANA","MAISON ECOLE JARDIN SOLEIL","HOUSE SCHOOL GARDEN PLANET").split(" "))[0];
  let x=mix([...w]).join("");if(x===w)x=[...w].reverse().join("");
  let cur="";const out=title("…"),m=msg();
  const keys=[...x].map(l=>btn(l,e=>{const k=e.currentTarget;if(k.disabled)return;k.disabled=true;k.style.opacity=".3";cur+=l;out.textContent=cur;if(cur.length===w.length){if(cur===w){m.textContent="🎉";end(melange)}else m.textContent="❌"}}));
  show(title(x),out,grid(5,...keys),grid(1,btn("⌫",()=>{cur="";out.textContent="…";m.textContent="";keys.forEach(k=>{k.disabled=false;k.style.opacity=1})})),m);
}
function caches(){
  const W=T("VARY BOKY TANY RANO","LUNE CHAT PAIN ROUE","MOON BOOK FISH TREE").split(" "),N=8,g=Array(N*N).fill("");
  W.forEach((w,i)=>{const line=i*2;let ids;
    do{const v=rnd(2),p=rnd(N-w.length+1);ids=[...w].map((c,j)=>v?(p+j)*N+line:line*N+p+j)}while(ids.some((k,j)=>g[k]&&g[k]!==w[j]));
    ids.forEach((k,j)=>g[k]=w[j])});
  const horiz=g.map(c=>c);let first=null,found=new Set();const m=msg();m.textContent=W.join(" · ");
  const els=horiz.map((c,i)=>btn(c||"ABEIKLMNORSTV"[rnd(13)],()=>{
    if(first===null){first=i;els[i].style.outline="3px solid #2563eb";return}
    els[first].style.outline="";const a=Math.min(first,i),b=Math.max(first,i);first=null;
    const step=b-a<N&&(a/N|0)===(b/N|0)?1:(b-a)%N===0?N:0;if(!step)return;
    const ids=[];for(let k=a;k<=b;k+=step)ids.push(k);
    const s=ids.map(k=>els[k].textContent).join("");if(!W.includes(s))return;
    found.add(s);ids.forEach(k=>els[k].style.setProperty("background","#86efac","important"));
    m.textContent=W.map(w=>found.has(w)?"✅"+w:w).join(" · ");if(found.size===W.length)end(caches);
  }));
  els.forEach(e=>e.style.padding="8px 0");show(m,grid(N,...els));
}
function sudoku(){
  const lvl=(n,holes)=>uiBtn(n,()=>{
    const p=()=>mix([0,1,2]).flatMap(b=>mix([0,1,2]).map(i=>b*3+i)),R=p(),C=p(),D=mix([1,2,3,4,5,6,7,8,9]);
    const v=R.flatMap(r=>C.map(c=>D[(r*3+(r/3|0)+c)%9])),free=new Set(mix([...Array(81).keys()]).slice(0,holes));
    free.forEach(i=>v[i]=0);let sel=-1,won=false;const m=msg();
    const els=v.map((x,i)=>{const e=btn(x||"",()=>{if(!free.has(i))return;if(sel>=0)els[sel].style.outline="";sel=i;e.style.outline="3px solid #2563eb"});e.style.cssText+=";padding:0;height:36px;border-radius:4px;"+((i%9)%3===2?"margin-right:3px;":"")+((i/9|0)%3===2?"margin-bottom:3px;":"")+(free.has(i)?"color:#2563eb!important":"");return e});
    const bad=()=>v.some((x,i)=>x&&v.some((y,j)=>i!==j&&x===y&&(i%9===j%9||(i/9|0)===(j/9|0)||((i/27|0)===(j/27|0)&&(i%9/3|0)===(j%9/3|0)))));
    const put=n=>{if(sel<0||won)return;v[sel]=n;els[sel].textContent=n||"";m.textContent=bad()?"⚠️":"";if(!bad()&&v.every(Boolean)){won=true;m.textContent="🎉";end(sudoku)}};
    const g=grid(9,...els);g.style.gap="2px";
    show(g,grid(5,...[1,2,3,4,5,6,7,8,9].map(n=>btn(n,()=>put(n))),btn("⌫",()=>put(0))),m);
  });
  show(title("Sudoku"),lvl(T("Mora","Facile","Easy"),30),lvl(T("Antonony","Moyen","Medium"),42),lvl(T("Sarotra","Difficile","Hard"),52));
}
function laby(){
  const N=9,w=[...Array(N*N)].map(()=>new Set()),seen=new Set([0]),st=[0];
  const near=i=>[i%N?i-1:-1,i%N<N-1?i+1:-1,i-N,i+N].filter(j=>j>=0&&j<N*N);
  while(st.length){const c=st[st.length-1],n=mix(near(c).filter(j=>!seen.has(j)))[0];if(n===undefined){st.pop();continue}w[c].add(n);w[n].add(c);seen.add(n);st.push(n)}
  let pos=0,won=false;const cells=w.map((o,i)=>H("div",{style:"aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-style:solid;border-color:#0f172a;border-width:"+[i-N,i+1,i+N,i-1].map((j,k)=>o.has(j)&&!(k===1&&i%N===N-1)&&!(k===3&&!(i%N))?"0":"1px").join(" ")}));
  const draw=()=>cells.forEach((c,i)=>c.textContent=i===pos?"🔵":i===N*N-1?"🏁":"");
  const go=d=>{const j=pos+d;if(won||!w[pos].has(j))return;pos=j;draw();if(pos===N*N-1){won=true;end(laby)}};
  const g=grid(N,...cells);g.style.gap="0";
  show(g,grid(3,H("span",null),btn("⬆️",()=>go(-N)),H("span",null),btn("⬅️",()=>go(-1)),btn("⬇️",()=>go(N)),btn("➡️",()=>go(1))));draw();
}
function simon(){
  const C=["🔴","🟢","🔵","🟡"],seq=[];let k=0,lock=true;const s=title(""),lamp=title("⚫");
  const play=()=>{lock=true;seq.push(rnd(4));k=0;s.textContent=seq.length;seq.forEach((c,i)=>setTimeout(()=>{lamp.textContent=C[c];setTimeout(()=>{lamp.textContent="⚫";if(i===seq.length-1)lock=false},450)},700*i+600))};
  show(s,lamp,grid(2,...C.map((c,i)=>btn(c,()=>{if(lock)return;if(seq[k]!==i){lock=true;s.textContent="❌ "+(seq.length-1);return end(simon)}if(++k===seq.length){lock=true;play()}}))));play();
}
function diff(){
  const E=[..."🐶🐱🐘🦋🌺🍌🚗⚽🎈🍎"],a=[...Array(16)].map(()=>E[rnd(E.length)]),b=[...a],d=new Set(mix([...Array(16).keys()]).slice(0,3));
  d.forEach(i=>b[i]=mix(E.filter(x=>x!==a[i]))[0]);let n=0;const m=msg();m.textContent="0 / 3";
  show(grid(4,...a.map(x=>H("div",{style:"text-align:center;font-size:24px"},x))),H("hr",null),grid(4,...b.map((x,i)=>btn(x,e=>{if(!d.delete(i))return;e.currentTarget.style.outline="3px solid #16a34a";m.textContent=++n+" / 3";if(n===3)end(diff)}))),m);
}
function echecs(){
  let B=[..."rnbqkbnrpppppppp"+".".repeat(32)+"PPPPPPPPRNBQKBNR"],sel=-1,over=false;
  const white=p=>p!=="."&&p===p.toUpperCase();
  const moves=(b,i)=>{const p=b[i],t=p.toLowerCase(),me=white(p),x=i%8,y=i/8|0,out=[];
    const add=(dx,dy,slide)=>{let X=x+dx,Y=y+dy;while(X>=0&&X<8&&Y>=0&&Y<8){const q=b[Y*8+X];if(q==="."||white(q)!==me)out.push(Y*8+X);if(q!=="."||!slide)break;X+=dx;Y+=dy}};
    const O=[[1,0],[-1,0],[0,1],[0,-1]],D=[[1,1],[1,-1],[-1,1],[-1,-1]];
    if(t==="p"){const f=me?-1:1,j=i+8*f;if(b[j]==="."){out.push(j);if(y===(me?6:1)&&b[j+8*f]===".")out.push(j+8*f)}[-1,1].forEach(dx=>{const q=b[j+dx];if(x+dx>=0&&x+dx<8&&q&&q!=="."&&white(q)!==me)out.push(j+dx)})}
    else if(t==="n")[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(d=>add(...d));
    else{if(t!=="b")O.forEach(d=>add(...d,t!=="k"));if(t!=="r")D.forEach(d=>add(...d,t!=="k"))}
    return out};
  const apply=(b,i,j)=>{const n=[...b];n[j]=n[i]==="P"&&j<8?"Q":n[i]==="p"&&j>55?"q":n[i];n[i]=".";return n};
  const check=(b,w)=>{const k=b.indexOf(w?"K":"k");return b.some((p,i)=>p!=="."&&white(p)!==w&&moves(b,i).includes(k))};
  const legal=(b,w)=>b.flatMap((p,i)=>p!=="."&&white(p)===w?moves(b,i).filter(j=>!check(apply(b,i,j),w)).map(j=>[i,j]):[]);
  const G={K:"♚",Q:"♛",R:"♜",B:"♝",N:"♞",P:"♟"},V={".":0,p:1,n:3,b:3,r:5,q:9,k:0},m=msg();
  const els=B.map((_,i)=>btn("",()=>{if(over)return;
    if(white(B[i])){sel=i;return draw()}
    if(sel<0||!legal(B,true).some(([a,b])=>a===sel&&b===i))return;
    B=apply(B,sel,i);sel=-1;const r=legal(B,false);
    if(!r.length){over=true;draw();m.textContent=check(B,false)?"🎉 "+T("Nandresy!","Échec et mat, gagné !","Checkmate, you win!"):"½";return end(echecs)}
    const [a,b]=mix(r).sort((p,q)=>V[B[q[1]].toLowerCase()]-V[B[p[1]].toLowerCase()])[0];B=apply(B,a,b);draw();
    if(!legal(B,true).length){over=true;m.textContent=check(B,true)?"😢 "+T("Resy","Échec et mat, perdu","Checkmate, you lose"):"½";end(echecs)}else if(check(B,true))m.textContent="⚠️";
  }));
  const draw=()=>{m.textContent="";els.forEach((e,i)=>{const p=B[i];e.textContent=p==="."?"":G[p.toUpperCase()]+"\uFE0E";e.style.cssText=BT+";padding:0;aspect-ratio:1;border-radius:0;font-size:30px;background:"+(i===sel?"#facc15":(i+(i/8|0))%2?"#769656":"#eeeed2")+"!important;color:"+(white(p)?"#fff":"#000")+"!important;text-shadow:0 0 2px "+(white(p)?"#000":"#fff")})};
  const g=grid(8,...els);g.style.gap="0";show(g,m);draw();
}
const MORE=[
 ["🧠 Quiz Mixed",()=>ask(window.aroBank(10),MORE[0][1])],
 ["❓ Ankamantatra|Devinettes|Riddles",()=>ask(DV,MORE[1][1])],
 ["📈 Quiz progressif",()=>ask(PR,MORE[2][1],false)],
 ["🏳️ Firenena|Devine le pays|Guess the country",()=>ask(fromPairs(PAYS),MORE[3][1])],
 ["🖼️ Sary|Devine l'image|Guess the picture",()=>ask(fromPairs(IMG),MORE[4][1])],
 ["🔗 Fampifandraisana|Associations|Associations",()=>ask(AS,MORE[5][1])],
 ["🗺️ Jeografia|Géographie|Geography",()=>ask(GEO,MORE[6][1])],
 ["🕵️ Iza moa?|Qui est qui ?|Who is it?",()=>ask(QUI,MORE[7][1])],
 ["🔢 Sudoku",sudoku],["🔎 Teny miafina|Mots cachés|Word search",caches],["🔀 Teny mifangaro|Mots mélangés|Scramble",melange],
 ["➡️ Filaharana|Suite logique|Sequences",suite],["🧩 Casse-tête|Casse-tête|Brain teaser",casse],["🌀 Labyrinthe|Labyrinthe|Maze",laby],
 ["🚦 Séquence|Répète la séquence|Repeat the sequence",simon],["👀 Fahasamihafana|Les différences|Spot the difference",diff],["♟️ Échecs|Échecs|Chess",echecs]];
/* Banque de quiz : ~300 questions, sans répétition jusqu'à épuisement */
const PY="🇲🇬,Madagascar,Antananarivo;🇫🇷,France,Paris;🇯🇵,Japon,Tokyo;🇰🇪,Kenya,Nairobi;🇨🇦,Canada,Ottawa;🇦🇺,Australie,Canberra;🇧🇷,Brésil,Brasilia;🇪🇬,Égypte,Le Caire;🇮🇹,Italie,Rome;🇪🇸,Espagne,Madrid;🇵🇹,Portugal,Lisbonne;🇩🇪,Allemagne,Berlin;🇬🇧,Royaume-Uni,Londres;🇮🇪,Irlande,Dublin;🇧🇪,Belgique,Bruxelles;🇳🇱,Pays-Bas,Amsterdam;🇨🇭,Suisse,Berne;🇦🇹,Autriche,Vienne;🇬🇷,Grèce,Athènes;🇳🇴,Norvège,Oslo;🇸🇪,Suède,Stockholm;🇫🇮,Finlande,Helsinki;🇩🇰,Danemark,Copenhague;🇮🇸,Islande,Reykjavik;🇵🇱,Pologne,Varsovie;🇭🇺,Hongrie,Budapest;🇷🇴,Roumanie,Bucarest;🇧🇬,Bulgarie,Sofia;🇭🇷,Croatie,Zagreb;🇷🇸,Serbie,Belgrade;🇺🇦,Ukraine,Kyiv;🇷🇺,Russie,Moscou;🇹🇷,Turquie,Ankara;🇨🇳,Chine,Pékin;🇮🇳,Inde,New Delhi;🇰🇷,Corée du Sud,Séoul;🇹🇭,Thaïlande,Bangkok;🇻🇳,Vietnam,Hanoï;🇵🇭,Philippines,Manille;🇵🇰,Pakistan,Islamabad;🇧🇩,Bangladesh,Dacca;🇳🇵,Népal,Katmandou;🇮🇷,Iran,Téhéran;🇮🇶,Irak,Bagdad;🇸🇦,Arabie saoudite,Riyad;🇯🇴,Jordanie,Amman;🇱🇧,Liban,Beyrouth;🇶🇦,Qatar,Doha;🇲🇦,Maroc,Rabat;🇩🇿,Algérie,Alger;🇹🇳,Tunisie,Tunis;🇸🇳,Sénégal,Dakar;🇲🇱,Mali,Bamako;🇳🇪,Niger,Niamey;🇬🇭,Ghana,Accra;🇳🇬,Nigeria,Abuja;🇨🇲,Cameroun,Yaoundé;🇨🇩,RD Congo,Kinshasa;🇦🇴,Angola,Luanda;🇿🇲,Zambie,Lusaka;🇿🇼,Zimbabwe,Harare;🇲🇿,Mozambique,Maputo;🇪🇹,Éthiopie,Addis-Abeba;🇺🇬,Ouganda,Kampala;🇷🇼,Rwanda,Kigali;🇲🇺,Maurice,Port-Louis;🇰🇲,Comores,Moroni;🇸🇨,Seychelles,Victoria;🇲🇽,Mexique,Mexico;🇨🇺,Cuba,La Havane;🇦🇷,Argentine,Buenos Aires;🇨🇱,Chili,Santiago;🇵🇪,Pérou,Lima;🇨🇴,Colombie,Bogota;🇻🇪,Venezuela,Caracas;🇺🇾,Uruguay,Montevideo".split(";").map(x=>x.split(","));
const EL="H,Hydrogène;He,Hélium;Li,Lithium;C,Carbone;N,Azote;O,Oxygène;F,Fluor;Ne,Néon;Na,Sodium;Mg,Magnésium;Al,Aluminium;Si,Silicium;P,Phosphore;S,Soufre;Cl,Chlore;Ar,Argon;K,Potassium;Ca,Calcium;Fe,Fer;Cu,Cuivre;Zn,Zinc;Ag,Argent;Sn,Étain;I,Iode;Pt,Platine;Au,Or;Hg,Mercure;Pb,Plomb;U,Uranium;Ni,Nickel".split(";").map(x=>x.split(","));
window.aroBank=(n,extra=[])=>{
  const all=[];
  const add=(id,q,P,i,k)=>all.push([id,q,P[i][k],...mix(P.filter((_,j)=>j!==i)).slice(0,3).map(p=>p[k])]);
  PY.forEach(([f,c,v],i)=>{
    add("c"+i,T("Renivohitr'i ","Capitale : ","Capital of ")+c+" ?",PY,i,2);
    add("p"+i,v+T(" : renivohitry ny firenena inona?"," est la capitale de quel pays ?"," is the capital of which country?"),PY,i,1);
    add("f"+i,f+T(" Firenena inona?"," Quel pays ?"," Which country?"),PY,i,1)});
  EL.forEach(([s,e],i)=>{
    add("s"+i,T("Marika simika: ","Symbole chimique : ","Chemical symbol: ")+e+" ?",EL,i,0);
    add("e"+i,T("Singa inona ny ","Quel élément a le symbole ","Which element is ")+s+" ?",EL,i,1)});
  [...QZ,...GEO.slice(5)].forEach(([q,r,...w],i)=>all.push(["q"+i,L(q),L(r),...w.map(L)]));
  extra.forEach(([q,o,c])=>all.push(["x"+q,q,o[c],...o.filter((_,j)=>j!==c)]));
  let seen=[];try{seen=JSON.parse(localStorage.getItem("aro_qseen"))||[]}catch(e){}
  const done=new Set(seen);let pool=all.filter(a=>!done.has(a[0]));
  if(pool.length<n){seen=[];pool=all}
  const pick=mix([...pool]).slice(0,n);
  try{localStorage.setItem("aro_qseen",JSON.stringify([...seen,...pick.map(a=>a[0])]))}catch(e){}
  return pick.map(a=>a.slice(1));
};
function menu(){
  show(title("🎮 ARO Jeux"),
    uiBtn("🧮 "+T("Kajy an-tsaina","Calcul mental","Mental math"),calcul),
    uiBtn("🃏 "+T("Fitadidiana","Mémoire","Memory"),memoire),
    uiBtn("🔤 Pendu",pendu),
    uiBtn("✅ "+T("Marina sa diso","Vrai ou Faux","True or False"),vraiFaux),
    uiBtn("✊ "+T("Vato-Taratasy-Hety","Pierre-Papier-Ciseaux","Rock-Paper-Scissors"),ppc),
    ...MORE.map(([n,fn])=>{const i=n.split(" ")[0],l=L(n);return uiBtn(l.startsWith(i)?l:i+" "+l,fn)}));
  atMenu=true;
}
window.aroJeux=()=>{
  body=H("div",{style:"max-width:480px;margin:0 auto"});
  box=uiPage();box.append(uiBtn("‹ "+T("Hiverina","Retour","Back"),()=>atMenu?box.remove():menu()),body);
  document.body.appendChild(box);menu();
};
})();
