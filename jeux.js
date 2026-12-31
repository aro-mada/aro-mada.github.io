/* ARO Jeux v2 — 23 lalao · Malagasy + Français + English miaraka */
(function(){
"use strict";
const H=(tag,p,...kids)=>{const e=document.createElement(tag);
  if(p)for(const k in p){const v=p[k];
    if(k==="on")for(const ev in v)e.addEventListener(ev,v[ev]);
    else if(v!=null)e.setAttribute(k,v);}
  e.append(...kids.flat().filter(c=>c!=null&&c!==false));
  return e};
const rnd=n=>Math.floor(Math.random()*n);
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=n=>[...Array(n).keys()];

/* ---------- Teny telo: [mg, fr, en] ---------- */
const same=s=>[s,s,s];
const S=s=>{const a=String(s).split("|");return a.length===3?a:same(a[0])};
/* Teny ampiasaina: mitovy amin'ny teny ao amin'ny app (mg / fr / en) */
const jxLang=()=>{try{return LANG}catch(e){return "mg"}};
const jxIdx=()=>({mg:0,fr:1,en:2})[jxLang()]??0;
/* Chrome (lohateny, bokotra, anarana lalao): teny iray ihany araka ny app */
const one=x=>Array.isArray(x)?(x[jxIdx()]||x[0]):x;
const hd=(x,size)=>H("div",{style:"text-align:center;margin:12px 0;font-weight:800;line-height:1.35;font-size:"+(size||20)+"px"},one(x));
const JX_CSS=`
body.jx-open #adbox,body.jx-open .adbox{display:none!important}
.jx-hero{position:relative;overflow:hidden;border-radius:22px;padding:22px 18px;margin:6px 0 16px;text-align:center;color:#fff;background:linear-gradient(135deg,#1d4ed8 0%,#7c3aed 55%,#db2777 100%);box-shadow:0 12px 30px rgba(79,70,229,.35)}
.jx-hero b{display:block;font-size:26px;letter-spacing:.3px}
.jx-hero span{display:block;opacity:.9;font-size:13px;margin-top:4px}
.jx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.jx-tile{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:14px;border-radius:20px;background:#fff;color:#0f172a;box-shadow:0 6px 18px rgba(15,23,42,.10);transition:transform .15s ease,box-shadow .15s ease;min-height:112px}
.jx-tile:active{transform:scale(.97)}
.jx-ic{width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:inset 0 -3px 0 rgba(0,0,0,.12)}
.jx-nm{font-size:14px;font-weight:700;line-height:1.3}
.jx-back{width:100%;margin:0 0 10px;border:0;border-radius:14px;padding:12px;font-weight:800;font-size:15px;color:#fff;background:#0f172a;cursor:pointer}
.jx-btn{border-radius:16px!important;box-shadow:0 3px 8px rgba(15,23,42,.08)!important;transition:transform .12s ease}
.jx-btn:active{transform:scale(.98)}
.jx-card{border-radius:18px;box-shadow:0 6px 18px rgba(15,23,42,.08)}
@media (prefers-color-scheme:dark){.jx-tile{background:#1e293b;color:#f1f5f9}}
`;
if(typeof document!=="undefined"&&!document.getElementById("jx-css")){const st=document.createElement("style");st.id="jx-css";st.textContent=JX_CSS;document.head.appendChild(st)}
function tri(x,big){
  if(x[0]===x[1]&&x[1]===x[2])return H("span",{style:"display:block;font-weight:800"+(big?";font-size:22px":"")},x[0]);
  return H("span",{style:"display:block"},["MG","FR","EN"].map((t,i)=>H("span",{style:"display:block;line-height:1.35;margin:"+(big?"5px":"1px")+" 0"+(big?";font-size:"+(i?16:18)+"px":"")},
    H("small",{style:"opacity:.55;font-weight:800;margin-right:6px;font-size:10px"},t),x[i])));
}
const W={
  again:S("Averina|Rejouer|Play again"),games:S("Lalao|Jeux|Games"),back:S("Hiverina|Retour|Back"),next:S("Manaraka|Suivant|Next"),
  good:S("Marina ny valinao !|Bonne réponse !|Correct answer!"),bad:S("Diso ny valinao.|Mauvaise réponse.|Wrong answer."),
  answer:S("Ny valiny marina|La bonne réponse|The correct answer"),score:S("Vokatra|Score|Score"),win:S("Nandresy ianao !|Vous avez gagné !|You win!"),
  lose:S("Resy ianao.|Vous avez perdu.|You lose."),draw:S("Sahala|Match nul|Draw"),moves:S("Fihetsika|Coups|Moves"),
  report:S("Tatitra hadisoana|Signaler une erreur|Report an error"),sent:S("Voaray ny tatitra, misaotra.|Signalement envoyé, merci.|Report sent, thank you."),
  notsent:S("Tsy lasa ny tatitra, andramo indray.|Envoi impossible, réessayez.|Could not send, try again."),
  kids:S("Ankizy|Enfants|Children"),teens:S("Tanora|Jeunes|Teens"),adults:S("Olon-dehibe|Adultes|Adults"),
  easy:S("Mora|Facile|Easy"),mid:S("Antonony|Moyen|Medium"),hard:S("Sarotra|Difficile|Hard"),
  level:S("Safidio ny sokajy|Choisissez la catégorie|Choose a category")
};
const fill=(t,...v)=>t.map((s,i)=>s.replace(/\{(\d)\}/g,(_,n)=>Array.isArray(v[n])?v[n][i]:v[n]));

/* ---------- Endrika ---------- */
const BT="width:auto;margin:0;padding:12px 6px;border:0;border-radius:16px;box-shadow:0 3px 8px rgba(15,23,42,.08);background:#e9ebf2!important;color:#0f172a!important;font-size:17px;font-weight:700;min-width:0";
const btn=(c,fn,extra)=>H("button",{type:"button",style:BT+(extra||""),on:{click:fn}},c);
const wide=(x,fn)=>btn(Array.isArray(x)?tri(x):x,fn,";width:100%;margin-top:8px;text-align:left;padding:11px 14px;font-size:15px");
const grid=(n,...k)=>H("div",{style:"display:grid;grid-template-columns:repeat("+n+",minmax(0,1fr));gap:8px;margin-top:12px"},...k);
const hr=x=>H("div",{style:"text-align:center;margin:12px 0"},H("span",{style:"font-weight:800;font-size:22px;display:block"},one(x)));
const head=x=>H("div",{style:"text-align:center;margin:12px 0"},tri(x,true));
const big=s=>H("div",{style:"font-size:30px;font-weight:800;text-align:center;margin:12px 0"},s);
const note=()=>H("div",{style:"text-align:center;margin-top:10px"});
const say=(el,...k)=>el.replaceChildren(...k);

let box,body,atMenu=true,run=0;
const show=(...k)=>{atMenu=false;body.replaceChildren(...k);box.scrollTop=0};
const again=fn=>grid(2,btn(one(W.again),fn,";font-weight:800"),btn(one(W.games),menu,";font-weight:800"));
const end=(el,fn)=>el.append(again(fn));
/* isa: ny server no mametra ny 15 isan'andro */
const reward=(g,p,cid)=>{if(p>0&&typeof window.gReport==="function")window.gReport(g,p,cid)};

/* ---------- Rotation: tantara isaky ny mpilalao sy isaky ny lalao ---------- */
const MEM={};
const who=()=>{try{return typeof uk==="function"?uk():""}catch(e){return""}};
const hKey=g=>"aro_h2"+who()+"_"+g;
function hist(g){const k=hKey(g);try{return JSON.parse(localStorage.getItem(k))||MEM[k]||[]}catch(e){return MEM[k]||[]}}
function remember(g,id){
  const k=hKey(g),h=hist(g).filter(x=>x!==id);h.push(id);
  MEM[k]=h.slice(-600);try{localStorage.setItem(k,JSON.stringify(MEM[k]))}catch(e){}
}
/* n ids: ireo mbola tsy hita aloha, avy eo ny tranainy indrindra */
function pick(g,ids,n){
  const h=hist(g),at=new Map(h.map((x,i)=>[x,i]));
  const fresh=mix(ids.filter(id=>!at.has(id)));
  const old=ids.filter(id=>at.has(id)).sort((a,b)=>at.get(a)-at.get(b));
  const eligible=old.slice(0,Math.max(0,old.length-20));
  return fresh.concat(mix(eligible),old.slice(eligible.length)).slice(0,n);
}

/* ---------- Tatitra hadisoana ---------- */
function reportBtn(game,id,text){
  const out=note();
  if(String(id).startsWith("x")&&window.api)window.api("/api/qbank/report",{method:"POST",body:JSON.stringify({ref:id,text:String(text).slice(0,300)})}).catch(()=>{});
  const b=btn(one(W.report),async()=>{
    b.disabled=true;
    try{const j=await window.api("/api/support",{method:"POST",body:JSON.stringify({text:("[Jeux] "+game+" · "+id+" · "+text).slice(0,900)})});
      if(!j||j.error)throw j;say(out,one(W.sent));b.remove()}
    catch(e){b.disabled=false;say(out,one(W.notsent))}
  },";width:100%;margin-top:14px;font-size:12px;background:transparent!important;opacity:.7");
  return H("div",null,b,out);
}

/* ---------- Quiz iombonana: item = {id, q, r, w:[3], e?, img?, keep?} ---------- */
/* Fanontaniana avy ao amin'ny banque ARO (valide ihany) */
let QBX=null,QBXL=false;
function qbExtra(game){
  if(QBX===null&&!QBXL){QBXL=true;Promise.resolve().then(()=>window.api("/api/qbank/public")).then(j=>{QBX=(j&&j.items)||{}}).catch(()=>{QBX={}})}
  return ((QBX&&QBX[game])||[]).map(x=>({id:"x"+x.id,q:S(x.q),r:S(x.r),w:(x.w||[]).map(S),e:x.e?S(x.e):undefined}));
}
function quiz(game,bank,self,o={}){
  bank=bank.concat(qbExtra(game));
  const n=o.n||10;
  const byId=new Map(bank.map(x=>[x.id,x]));
  let ids=pick(game,[...byId.keys()],n);
  if(o.sort)ids.sort((a,b)=>o.sort(byId.get(a))-o.sort(byId.get(b)));
  let i=0,ok=0;
  const next=()=>{
    if(i===ids.length){
      if(o.cat)reward(o.cat,Math.round(ok*5/ids.length),game+":"+ids.join(","));
      return show(hr(W.score),big(ok+" / "+ids.length),again(self));
    }
    const it=byId.get(ids[i++]);remember(game,it.id);
    const opts=it.keep?[it.r,...it.w]:mix([it.r,...it.w]);
    const after=note();let done=false;
    const els=opts.map(v=>wide(v,()=>{
      if(done)return;done=true;const good=v===it.r;if(good)ok++;
      els.forEach((e,k)=>{if(opts[k]===it.r)e.style.setProperty("background","#86efac","important");else if(opts[k]===v)e.style.setProperty("background","#fca5a5","important")});
      after.append(hr(good?W.good:W.bad),H("div",{style:"background:#f1f5f9;border-radius:12px;padding:10px"},tri(it.e||fill(S("Ny valiny marina: {0}|La bonne réponse : {0}|The correct answer: {0}"),it.r))),
        wide(W.next,next),reportBtn(game,it.id,it.q[1]+" → "+it.r[1]));
    }));
    show(H("div",{style:"font-weight:700"},i+" / "+ids.length),it.img?big(it.img):"",head(it.q),...els,after);
  };next();
}

/* ====================== ANGONA ====================== */
/* sainam-pirenena(kaody) | fr | en | renivohitra fr | en (raha samy hafa) | kaontinanta | mg
   "" = tsy anontaniana ny renivohitra (roa na telo, na mbola miova) */
const CT=[
 "MG|Madagascar|Madagascar|Antananarivo||F|Madagasikara","ZA|Afrique du Sud|South Africa|||F|Afrika Atsimo","DZ|Algérie|Algeria|Alger|Algiers|F|Alzeria","AO|Angola|Angola|Luanda||F",
 "BJ|Bénin|Benin|Porto-Novo||F","BW|Botswana|Botswana|Gaborone||F","BF|Burkina Faso|Burkina Faso|Ouagadougou||F","BI|Burundi|Burundi|Gitega||F","CM|Cameroun|Cameroon|Yaoundé||F|Kamerona",
 "CV|Cap-Vert|Cape Verde|Praia||F","CF|République centrafricaine|Central African Republic|Bangui||F","KM|Comores|Comoros|Moroni||F|Kaomoro","CG|République du Congo|Republic of the Congo|Brazzaville||F",
 "CD|RD Congo|DR Congo|Kinshasa||F","CI|Côte d'Ivoire|Ivory Coast|Yamoussoukro||F","DJ|Djibouti|Djibouti|Djibouti||F","EG|Égypte|Egypt|Le Caire|Cairo|F|Ejipta","ER|Érythrée|Eritrea|Asmara||F",
 "SZ|Eswatini|Eswatini|||F","ET|Éthiopie|Ethiopia|Addis-Abeba|Addis Ababa|F|Etiopia","GA|Gabon|Gabon|Libreville||F","GM|Gambie|Gambia|Banjul||F","GH|Ghana|Ghana|Accra||F","GN|Guinée|Guinea|Conakry||F",
 "GW|Guinée-Bissau|Guinea-Bissau|Bissau||F","GQ|Guinée équatoriale|Equatorial Guinea|||F","KE|Kenya|Kenya|Nairobi||F|Kenya","LS|Lesotho|Lesotho|Maseru||F","LR|Liberia|Liberia|Monrovia||F",
 "LY|Libye|Libya|Tripoli||F|Libia","MW|Malawi|Malawi|Lilongwe||F","ML|Mali|Mali|Bamako||F","MA|Maroc|Morocco|Rabat||F|Maraoka","MU|Maurice|Mauritius|Port-Louis|Port Louis|F|Maorisy",
 "MR|Mauritanie|Mauritania|Nouakchott||F","MZ|Mozambique|Mozambique|Maputo||F|Mozambika","NA|Namibie|Namibia|Windhoek||F","NE|Niger|Niger|Niamey||F","NG|Nigeria|Nigeria|Abuja||F|Nizeria",
 "UG|Ouganda|Uganda|Kampala||F|Oganda","RW|Rwanda|Rwanda|Kigali||F","ST|Sao Tomé-et-Principe|São Tomé and Príncipe|São Tomé||F","SN|Sénégal|Senegal|Dakar||F|Senegaly","SC|Seychelles|Seychelles|Victoria||F|Seychelles",
 "SL|Sierra Leone|Sierra Leone|Freetown||F","SO|Somalie|Somalia|Mogadiscio|Mogadishu|F|Somalia","SD|Soudan|Sudan|Khartoum||F|Sodàna","SS|Soudan du Sud|South Sudan|Djouba|Juba|F","TZ|Tanzanie|Tanzania|Dodoma||F|Tanzania",
 "TD|Tchad|Chad|N'Djamena||F","TG|Togo|Togo|Lomé||F","TN|Tunisie|Tunisia|Tunis||F|Tonizia","ZM|Zambie|Zambia|Lusaka||F|Zambia","ZW|Zimbabwe|Zimbabwe|Harare||F",
 "AF|Afghanistan|Afghanistan|Kaboul|Kabul|A","SA|Arabie saoudite|Saudi Arabia|Riyad|Riyadh|A|Arabia Saodita","AM|Arménie|Armenia|Erevan|Yerevan|A","AZ|Azerbaïdjan|Azerbaijan|Bakou|Baku|A","BH|Bahreïn|Bahrain|Manama||A",
 "BD|Bangladesh|Bangladesh|Dacca|Dhaka|A","BT|Bhoutan|Bhutan|Thimphou|Thimphu|A","BN|Brunei|Brunei|Bandar Seri Begawan||A","KH|Cambodge|Cambodia|Phnom Penh||A|Kambôdza","CN|Chine|China|Pékin|Beijing|A|Sina",
 "KP|Corée du Nord|North Korea|Pyongyang||A|Korea Avaratra","KR|Corée du Sud|South Korea|Séoul|Seoul|A|Korea Atsimo","AE|Émirats arabes unis|United Arab Emirates|Abou Dabi|Abu Dhabi|A","GE|Géorgie|Georgia|Tbilissi|Tbilisi|A",
 "IN|Inde|India|New Delhi||A|India","ID|Indonésie|Indonesia|||A|Indonezia","IQ|Irak|Iraq|Bagdad|Baghdad|A","IR|Iran|Iran|Téhéran|Tehran|A","IL|Israël|Israel|||A|Israely","JP|Japon|Japan|Tokyo||A|Japana",
 "JO|Jordanie|Jordan|Amman||A|Jordania","KZ|Kazakhstan|Kazakhstan|Astana||A","KG|Kirghizistan|Kyrgyzstan|Bichkek|Bishkek|A","KW|Koweït|Kuwait|Koweït|Kuwait City|A","LA|Laos|Laos|Vientiane||A",
 "LB|Liban|Lebanon|Beyrouth|Beirut|A|Libanona","MY|Malaisie|Malaysia|Kuala Lumpur||A|Malezia","MV|Maldives|Maldives|Malé||A","MN|Mongolie|Mongolia|Oulan-Bator|Ulaanbaatar|A","MM|Myanmar|Myanmar|Naypyidaw||A",
 "NP|Népal|Nepal|Katmandou|Kathmandu|A","OM|Oman|Oman|Mascate|Muscat|A","UZ|Ouzbékistan|Uzbekistan|Tachkent|Tashkent|A","PK|Pakistan|Pakistan|Islamabad||A|Pakistana","PH|Philippines|Philippines|Manille|Manila|A|Filipina",
 "QA|Qatar|Qatar|Doha||A","SG|Singapour|Singapore|Singapour|Singapore|A","LK|Sri Lanka|Sri Lanka|||A","SY|Syrie|Syria|Damas|Damascus|A|Syria","TJ|Tadjikistan|Tajikistan|Douchanbé|Dushanbe|A",
 "TH|Thaïlande|Thailand|Bangkok||A|Thailandy","TL|Timor oriental|East Timor|Dili||A","TM|Turkménistan|Turkmenistan|Achgabat|Ashgabat|A","TR|Turquie|Turkey|Ankara||A|Torkia","VN|Vietnam|Vietnam|Hanoï|Hanoi|A|Vietnam","YE|Yémen|Yemen|Sanaa|Sana'a|A",
 "AL|Albanie|Albania|Tirana||E","DE|Allemagne|Germany|Berlin||E|Alemaina","AD|Andorre|Andorra|Andorre-la-Vieille|Andorra la Vella|E","AT|Autriche|Austria|Vienne|Vienna|E|Aotrisy","BE|Belgique|Belgium|Bruxelles|Brussels|E|Belzika",
 "BY|Biélorussie|Belarus|Minsk||E","BA|Bosnie-Herzégovine|Bosnia and Herzegovina|Sarajevo||E","BG|Bulgarie|Bulgaria|Sofia||E|Bolgaria","CY|Chypre|Cyprus|Nicosie|Nicosia|E","HR|Croatie|Croatia|Zagreb||E|Kroasia",
 "DK|Danemark|Denmark|Copenhague|Copenhagen|E|Danemarka","ES|Espagne|Spain|Madrid||E|Espaina","EE|Estonie|Estonia|Tallinn||E","FI|Finlande|Finland|Helsinki||E|Finlandy","FR|France|France|Paris||E|Frantsa",
 "GR|Grèce|Greece|Athènes|Athens|E|Gresy","HU|Hongrie|Hungary|Budapest||E|Hongria","IE|Irlande|Ireland|Dublin||E|Irlandy","IS|Islande|Iceland|Reykjavik||E","IT|Italie|Italy|Rome||E|Italia",
 "LV|Lettonie|Latvia|Riga||E","LI|Liechtenstein|Liechtenstein|Vaduz||E","LT|Lituanie|Lithuania|Vilnius||E","LU|Luxembourg|Luxembourg|Luxembourg||E","MK|Macédoine du Nord|North Macedonia|Skopje||E",
 "MT|Malte|Malta|La Valette|Valletta|E","MD|Moldavie|Moldova|Chisinau|Chișinău|E","MC|Monaco|Monaco|Monaco||E","ME|Monténégro|Montenegro|Podgorica||E","NO|Norvège|Norway|Oslo||E|Norvezy",
 "NL|Pays-Bas|Netherlands|Amsterdam||E|Holandy","PL|Pologne|Poland|Varsovie|Warsaw|E|Polonina","PT|Portugal|Portugal|Lisbonne|Lisbon|E|Portogaly","CZ|Tchéquie|Czechia|Prague||E","RO|Roumanie|Romania|Bucarest|Bucharest|E|Romania",
 "GB|Royaume-Uni|United Kingdom|Londres|London|E|Fanjakana Mitambatra","RU|Russie|Russia|Moscou|Moscow|E|Rosia","SM|Saint-Marin|San Marino|Saint-Marin|San Marino|E","RS|Serbie|Serbia|Belgrade||E","SK|Slovaquie|Slovakia|Bratislava||E",
 "SI|Slovénie|Slovenia|Ljubljana||E","SE|Suède|Sweden|Stockholm||E|Soeda","CH|Suisse|Switzerland|||E|Soisa","UA|Ukraine|Ukraine|Kyiv||E|Okraina","VA|Vatican|Vatican City|||E|Vatikana",
 "CA|Canada|Canada|Ottawa||N|Kanada","US|États-Unis|United States|Washington|Washington, D.C.|N|Etazonia","MX|Mexique|Mexico|Mexico|Mexico City|N|Meksika","GT|Guatemala|Guatemala|Guatemala|Guatemala City|N","BZ|Belize|Belize|Belmopan||N",
 "HN|Honduras|Honduras|Tegucigalpa||N","SV|Salvador|El Salvador|San Salvador||N","NI|Nicaragua|Nicaragua|Managua||N","CR|Costa Rica|Costa Rica|San José||N","PA|Panama|Panama|Panama|Panama City|N",
 "CU|Cuba|Cuba|La Havane|Havana|N|Kiobà","HT|Haïti|Haiti|Port-au-Prince||N","DO|République dominicaine|Dominican Republic|Saint-Domingue|Santo Domingo|N","JM|Jamaïque|Jamaica|Kingston||N|Jamaika","BS|Bahamas|Bahamas|Nassau||N",
 "BB|Barbade|Barbados|Bridgetown||N","TT|Trinité-et-Tobago|Trinidad and Tobago|Port-d'Espagne|Port of Spain|N","AG|Antigua-et-Barbuda|Antigua and Barbuda|Saint John's||N","DM|Dominique|Dominica|Roseau||N","GD|Grenade|Grenada|Saint-Georges|St. George's|N",
 "KN|Saint-Christophe-et-Niévès|Saint Kitts and Nevis|Basseterre||N","LC|Sainte-Lucie|Saint Lucia|Castries||N","VC|Saint-Vincent-et-les-Grenadines|Saint Vincent and the Grenadines|Kingstown||N",
 "AR|Argentine|Argentina|Buenos Aires||S|Arzantina","BO|Bolivie|Bolivia|||S","BR|Brésil|Brazil|Brasilia|Brasília|S|Brezila","CL|Chili|Chile|Santiago||S|Shily","CO|Colombie|Colombia|Bogota|Bogotá|S|Kolombia",
 "EC|Équateur|Ecuador|Quito||S","GY|Guyana|Guyana|Georgetown||S","PY|Paraguay|Paraguay|Asuncion|Asunción|S","PE|Pérou|Peru|Lima||S|Peroa","SR|Suriname|Suriname|Paramaribo||S","UY|Uruguay|Uruguay|Montevideo||S","VE|Venezuela|Venezuela|Caracas||S",
 "AU|Australie|Australia|Canberra||O|Aostralia","FJ|Fidji|Fiji|Suva||O","KI|Kiribati|Kiribati|Tarawa-Sud|South Tarawa|O","MH|Îles Marshall|Marshall Islands|Majuro||O","FM|Micronésie|Micronesia|Palikir||O","NR|Nauru|Nauru|||O",
 "NZ|Nouvelle-Zélande|New Zealand|Wellington||O|Zelandy Vaovao","PW|Palaos|Palau|Ngerulmud||O","PG|Papouasie-Nouvelle-Guinée|Papua New Guinea|Port Moresby||O","WS|Samoa|Samoa|Apia||O","SB|Îles Salomon|Solomon Islands|Honiara||O",
 "TO|Tonga|Tonga|Nuku'alofa||O","TV|Tuvalu|Tuvalu|Funafuti||O","VU|Vanuatu|Vanuatu|Port-Vila|Port Vila|O"
].map(s=>{const [k,fr,en,cf="",ce="",c,mg]=s.split("|");
  return {k,flag:String.fromCodePoint(...[...k].map(ch=>127397+ch.charCodeAt(0))),n:[mg||fr,fr,en],cap:cf?[ce||cf,cf,ce||cf]:null,c}});
const CONT={F:S("Afrika|Afrique|Africa"),A:S("Azia|Asie|Asia"),E:S("Eoropa|Europe|Europe"),N:S("Amerika Avaratra|Amérique du Nord|North America"),S:S("Amerika Atsimo|Amérique du Sud|South America"),O:S("Oseania|Océanie|Oceania")};
/* firenena mizara kaontinanta roa: tsy anontaniana */
const TWO=new Set(["RU","TR","KZ","GE","AZ","AM","CY","EG","ID","TL","PA","TT"]);

const EL=("H,Hydrogène,Hydrogen;He,Hélium,Helium;Li,Lithium,Lithium;Be,Béryllium,Beryllium;B,Bore,Boron;C,Carbone,Carbon;N,Azote,Nitrogen;O,Oxygène,Oxygen;F,Fluor,Fluorine;Ne,Néon,Neon;"+
"Na,Sodium,Sodium;Mg,Magnésium,Magnesium;Al,Aluminium,Aluminium;Si,Silicium,Silicon;P,Phosphore,Phosphorus;S,Soufre,Sulfur;Cl,Chlore,Chlorine;Ar,Argon,Argon;K,Potassium,Potassium;Ca,Calcium,Calcium;"+
"Sc,Scandium,Scandium;Ti,Titane,Titanium;V,Vanadium,Vanadium;Cr,Chrome,Chromium;Mn,Manganèse,Manganese;Fe,Fer,Iron;Co,Cobalt,Cobalt;Ni,Nickel,Nickel;Cu,Cuivre,Copper;Zn,Zinc,Zinc;"+
"Ga,Gallium,Gallium;Ge,Germanium,Germanium;As,Arsenic,Arsenic;Se,Sélénium,Selenium;Br,Brome,Bromine;Kr,Krypton,Krypton;Rb,Rubidium,Rubidium;Sr,Strontium,Strontium;Y,Yttrium,Yttrium;Zr,Zirconium,Zirconium;"+
"Nb,Niobium,Niobium;Mo,Molybdène,Molybdenum;Tc,Technétium,Technetium;Ru,Ruthénium,Ruthenium;Rh,Rhodium,Rhodium;Pd,Palladium,Palladium;Ag,Argent,Silver;Cd,Cadmium,Cadmium;In,Indium,Indium;Sn,Étain,Tin;"+
"Sb,Antimoine,Antimony;Te,Tellure,Tellurium;I,Iode,Iodine;Xe,Xénon,Xenon;Cs,Césium,Caesium;Ba,Baryum,Barium;La,Lanthane,Lanthanum;Ce,Cérium,Cerium;Pr,Praséodyme,Praseodymium;Nd,Néodyme,Neodymium;"+
"Pm,Prométhium,Promethium;Sm,Samarium,Samarium;Eu,Europium,Europium;Gd,Gadolinium,Gadolinium;Tb,Terbium,Terbium;Dy,Dysprosium,Dysprosium;Ho,Holmium,Holmium;Er,Erbium,Erbium;Tm,Thulium,Thulium;Yb,Ytterbium,Ytterbium;"+
"Lu,Lutécium,Lutetium;Hf,Hafnium,Hafnium;Ta,Tantale,Tantalum;W,Tungstène,Tungsten;Re,Rhénium,Rhenium;Os,Osmium,Osmium;Ir,Iridium,Iridium;Pt,Platine,Platinum;Au,Or,Gold;Hg,Mercure,Mercury;"+
"Tl,Thallium,Thallium;Pb,Plomb,Lead;Bi,Bismuth,Bismuth;Po,Polonium,Polonium;At,Astate,Astatine;Rn,Radon,Radon;Fr,Francium,Francium;Ra,Radium,Radium;Ac,Actinium,Actinium;Th,Thorium,Thorium;"+
"Pa,Protactinium,Protactinium;U,Uranium,Uranium;Np,Neptunium,Neptunium;Pu,Plutonium,Plutonium;Am,Américium,Americium;Cm,Curium,Curium;Bk,Berkélium,Berkelium;Cf,Californium,Californium;Es,Einsteinium,Einsteinium;Fm,Fermium,Fermium;"+
"Md,Mendélévium,Mendelevium;No,Nobélium,Nobelium;Lr,Lawrencium,Lawrencium;Rf,Rutherfordium,Rutherfordium;Db,Dubnium,Dubnium;Sg,Seaborgium,Seaborgium;Bh,Bohrium,Bohrium;Hs,Hassium,Hassium;Mt,Meitnérium,Meitnerium;Ds,Darmstadtium,Darmstadtium;"+
"Rg,Roentgenium,Roentgenium;Cn,Copernicium,Copernicium;Nh,Nihonium,Nihonium;Fl,Flérovium,Flerovium;Mc,Moscovium,Moscovium;Lv,Livermorium,Livermorium;Ts,Tennesse,Tennessine;Og,Oganesson,Oganesson")
.split(";").map(s=>{const [sym,fr,en]=s.split(",");return {sym,n:[fr,fr,en]}});

/* 3 safidy diso samy hafa amin'ny valiny */
function others(r,list){const seen=new Set([r.join("|")]),out=[];for(const x of mix([...list])){const k=x.join("|");if(!seen.has(k)){seen.add(k);out.push(x);if(out.length===3)break}}return out}
const Q=(id,q,r,w,e,img)=>({id,q,r,w,e,img});

function geoBank(){
  const out=[],caps=CT.filter(c=>c.cap),names=CT.map(c=>c.n),capL=caps.map(c=>c.cap),conts=Object.values(CONT);
  for(const c of caps){
    const e=fill(S("{0} no renivohitr'i {1}.|La capitale de ce pays ({1}) est {0}.|The capital of {1} is {0}."),c.cap,c.n);
    out.push(Q("c"+c.k,fill(S("Inona ny renivohitr'i {0}?|Quelle est la capitale de ce pays : {0} ?|What is the capital of {0}?"),c.n),c.cap,others(c.cap,capL),e));
    /* raha mitovy anarana ny tanàna sy ny firenena dia efa hita ny valiny */
    if(c.cap[1]!==c.n[1]&&!c.cap[1].includes(c.n[1]))
      out.push(Q("p"+c.k,fill(S("{0}: renivohitry ny firenena inona?|De quel pays {0} est-elle la capitale ?|{0} is the capital of which country?"),c.cap),c.n,others(c.n,names),e));
  }
  for(const c of CT)if(!TWO.has(c.k))
    out.push(Q("k"+c.k,fill(S("Ao amin'ny kaontinanta inona i {0}?|Sur quel continent se trouve ce pays : {0} ?|On which continent is {0}?"),c.n),CONT[c.c],others(CONT[c.c],conts),fill(S("{0}: {1}.|{0} : {1}.|{0}: {1}."),c.n,CONT[c.c])));
  return out.concat(GEOX());
}
const flagBank=()=>CT.map(c=>Q("f"+c.k,S("Firenena inona no manana ity saina ity?|Quel pays a ce drapeau ?|Which country has this flag?"),c.n,others(c.n,CT.map(x=>x.n)),
  fill(S("Ity ny sainan'i {0}.|C'est le drapeau de ce pays : {0}.|This is the flag of {0}."),c.n),c.flag))
  /* saina mitovy loatra */
  .filter(x=>!["f"+"TD","f"+"RO","fMC","fID"].includes(x.id));
function elBank(){
  const syms=EL.map(x=>same(x.sym)),names=EL.map(x=>x.n),out=[];
  for(const x of EL){
    const e=fill(S("Ny marika {0} dia an'ny singa {1}.|Le symbole {0} désigne cet élément : {1}.|The symbol {0} stands for {1}."),x.sym,x.n);
    out.push(Q("s"+x.sym,fill(S("Inona ny marika simikan'ny singa {0}?|Quel est le symbole chimique de cet élément : {0} ?|What is the chemical symbol of {0}?"),x.n),same(x.sym),others(same(x.sym),syms),e));
    out.push(Q("e"+x.sym,fill(S("Singa inona no manana ny marika {0}?|Quel élément a le symbole {0} ?|Which element has the symbol {0}?"),x.sym),x.n,others(x.n,names),e));
  }
  return out;
}

/* [id via index] fanontaniana: "mg|fr|en", valiny, 3 diso */
const rows=(p,a)=>a.map((x,i)=>Q(p+i,S(x[0]),S(x[1]),x.slice(2).map(S)));
const GEOX=()=>rows("gx",[
 ["Inona no tendrombohitra avo indrindra eto Madagasikara?|Quel est le plus haut sommet de Madagascar ?|What is the highest peak in Madagascar?","Maromokotro","Andringitra","Ankaratra","Marojejy"],
 ["Inona no ranomasimbe lehibe indrindra?|Quel est le plus grand océan ?|Which is the largest ocean?","Pasifika|Pacifique|Pacific","Atlantika|Atlantique|Atlantic","Indianina|Indien|Indian","Arktika|Arctique|Arctic"],
 ["Aiza i Madagasikara?|Dans quel océan se trouve Madagascar ?|In which ocean is Madagascar?","Ranomasimbe Indianina|Océan Indien|Indian Ocean","Ranomasimbe Pasifika|Océan Pacifique|Pacific Ocean","Ranomasimbe Atlantika|Océan Atlantique|Atlantic Ocean","Ranomasimbe Arktika|Océan Arctique|Arctic Ocean"],
 ["Inona no lakandranomasina manasaraka an'i Madagasikara amin'i Afrika?|Quel canal sépare Madagascar de l'Afrique ?|Which channel separates Madagascar from Africa?","Lakandranon'i Mozambika|Canal du Mozambique|Mozambique Channel","Lakandranon'i Suez|Canal de Suez|Suez Canal","Lakandranon'i Panama|Canal de Panama|Panama Canal","La Manche|La Manche|English Channel"],
 ["Inona no nosy lehibe indrindra eto an-tany?|Quelle est la plus grande île du monde ?|What is the largest island in the world?","Groenland|Groenland|Greenland","Madagasikara|Madagascar|Madagascar","Borneo|Bornéo|Borneo","Nouvelle-Guinée|Nouvelle-Guinée|New Guinea"],
 ["Inona no tendrombohitra avo indrindra eto an-tany (ambonin'ny ranomasina)?|Quel est le plus haut sommet du monde au-dessus de la mer ?|What is the highest mountain above sea level?","Everest","K2","Kilimandjaro|Kilimandjaro|Kilimanjaro","Mont Blanc"],
 ["Inona no tany efitra mafana lehibe indrindra?|Quel est le plus grand désert chaud du monde ?|What is the largest hot desert?","Sahara","Gobi","Kalahari","Atacama"]
]);
const RIDDLES=rows("r",[
 ["Manana nify aho nefa tsy misakafo.|J'ai des dents mais je ne mange pas.|I have teeth but never eat.","Fihogo|Un peigne|A comb","Alika|Un chien|A dog","Vava|Une bouche|A mouth","Sotro|Une cuillère|A spoon"],
 ["Arakaraka ny analana aminy no hihalehibeazany.|Plus on m'enlève, plus je grandis.|The more you take from me, the bigger I get.","Lavaka|Un trou|A hole","Vato|Une pierre|A stone","Hazo|Un arbre|A tree","Boky|Un livre|A book"],
 ["Manana fanjaitra aho ary milaza ny ora.|J'ai des aiguilles et je donne l'heure.|I have hands and I tell the time.","Famantaranandro|Une horloge|A clock","Seza|Une chaise|A chair","Trano|Une maison|A house","Lakana|Une pirogue|A canoe"],
 ["Arakaraka ny anamainako no hahalenako.|Plus je sèche, plus je suis mouillée.|The more I dry, the wetter I get.","Servieta|Une serviette|A towel","Rano|L'eau|Water","Masoandro|Le soleil|The sun","Afo|Le feu|Fire"],
 ["Anao aho nefa ny hafa no tena mampiasa ahy.|Je t'appartiens, mais les autres m'utilisent plus que toi.|I belong to you, but others use me more.","Ny anaranao|Ton prénom|Your name","Ny kiraronao|Tes chaussures|Your shoes","Ny volanao|Ton argent|Your money","Ny tranonao|Ta maison|Your house"],
 ["Manana kitendry maro aho nefa tsy mamoha varavarana.|J'ai des touches et des notes mais je n'ouvre aucune porte.|I have many keys but open no door.","Piano|Un piano|A piano","Fanalahidy|Une clé|A key","Valizy|Une valise|A suitcase","Varavarankely|Une fenêtre|A window"],
 ["Manana hatoka aho nefa tsy manan-doha.|J'ai un cou mais pas de tête.|I have a neck but no head.","Tavoahangy|Une bouteille|A bottle","Zirafy|Une girafe|A giraffe","Pataloha|Un pantalon|Trousers","Satroka|Un chapeau|A hat"],
 ["Lava aho rehefa tanora, fohy rehefa antitra.|Je suis grande quand je suis jeune et petite quand je suis vieille.|I am tall when young and short when old.","Labozia|Une bougie|A candle","Hazo|Un arbre|A tree","Ankizy|Un enfant|A child","Trano|Une maison|A house"],
 ["Mandeha aho nefa tsy manan-tongotra, ary manana farafara.|Je cours sans jambes et j'ai un lit sans jamais dormir.|I run without legs and have a bed but never sleep.","Renirano|Une rivière|A river","Fiara|Une voiture|A car","Bibilava|Un serpent|A snake","Rivotra|Le vent|The wind"],
 ["Miakatra foana aho fa tsy midina mihitsy.|Je monte toujours et je ne redescends jamais.|I always go up and never come down.","Taona|Ton âge|Your age","Orana|La pluie|Rain","Baolina|Un ballon|A ball","Ascenseur|Un ascenseur|A lift"],
 ["Tapahinao aho dia ianao no mitomany.|Coupe-moi et c'est toi qui pleures.|Cut me and you are the one who cries.","Tongolo|Un oignon|An onion","Akondro|Une banane|A banana","Mofo|Du pain|Bread","Hena|De la viande|Meat"],
 ["Manaraka anao foana aho rehefa misy hazavana.|Je te suis partout quand il y a de la lumière.|I follow you everywhere when there is light.","Aloka|Ton ombre|Your shadow","Alika|Ton chien|Your dog","Feo|Ta voix|Your voice","Rivotra|Le vent|The wind"],
 ["Manana ravina maro aho nefa tsy hazo.|J'ai des feuilles mais je ne suis pas un arbre.|I have leaves but I am not a tree.","Boky|Un livre|A book","Ala|Une forêt|A forest","Lamba|Un tissu|Cloth","Sary|Une photo|A photo"],
 ["Fotsy ny akanjoko, mavo ny foko.|Blanc dehors, jaune au cœur, je sors d'une poule.|White outside, yellow inside, I come from a hen.","Atody|Un œuf|An egg","Ronono|Du lait|Milk","Voanio|Une noix de coco|A coconut","Vary|Du riz|Rice"],
 ["Mahafeno ny efitrano aho nefa tsy mandany toerana.|Je remplis toute une pièce sans prendre de place.|I fill a whole room without taking up space.","Hazavana|La lumière|Light","Rano|L'eau|Water","Latabatra|Une table|A table","Olona|La foule|A crowd"],
 ["Rehefa lazainao ny anarako dia tapaka aho.|Dès que tu prononces mon nom, je n'existe plus.|As soon as you say my name, I am gone.","Fahanginana|Le silence|Silence","Alina|La nuit|Night","Tsiambaratelo|Un mensonge|A lie","Nofy|Un rêve|A dream"],
 ["Manana lafiny roa aho, tarehy sy vodiny, ary vola.|J'ai un côté pile et un côté face.|I have a head and a tail but no body.","Farantsa|Une pièce de monnaie|A coin","Alika|Un chien|A dog","Akoho|Une poule|A hen","Trondro|Un poisson|A fish"],
 ["Manidina aho nefa tsy manan'elatra, mitomany tsy manam-maso.|Je vole sans ailes et je pleure sans yeux.|I fly without wings and cry without eyes.","Rahona|Un nuage|A cloud","Vorona|Un oiseau|A bird","Fiaramanidina|Un avion|A plane","Lolo|Un papillon|A butterfly"],
 ["Rehefa misakafo aho dia velona, rehefa misotro rano dia maty.|Quand je mange je grandis, quand je bois je meurs.|Feed me and I live, give me water and I die.","Afo|Le feu|Fire","Zaridaina|Une plante|A plant","Trondro|Un poisson|A fish","Omby|Un zébu|A zebu"],
 ["Manana maso iray aho nefa tsy mahita.|J'ai un œil mais je ne vois pas.|I have one eye but cannot see.","Fanjaitra|Une aiguille|A needle","Fihogo|Un peigne|A comb","Jiro|Une lampe|A lamp","Kitapo|Un sac|A bag"],
 ["Mameno ahy ny lavaka nefa mitana rano aho.|Je suis pleine de trous mais je retiens l'eau.|I am full of holes but still hold water.","Sipaonjy|Une éponge|A sponge","Harona|Un panier|A basket","Harato|Un filet|A net","Sivana|Une passoire|A sieve"],
 ["Azon'ny tananao ankavanana tazonina aho, fa tsy azon'ny ankavia mihitsy.|Ta main droite peut me tenir, mais jamais ta main gauche… qui suis-je ?|Your right hand can hold me but your left hand never can.","Ny kiho havia|Ton coude gauche|Your left elbow","Penina|Un stylo|A pen","Sotro|Une cuillère|A spoon","Kaopy|Une tasse|A cup"],
 ["Arakaraka ny andehananao no amelanao ahy maro.|Plus tu avances, plus tu me laisses derrière toi.|The more you take, the more you leave behind.","Dian-tongotra|Des empreintes de pas|Footsteps","Vola|De l'argent|Money","Namana|Des amis|Friends","Trano|Des maisons|Houses"],
 ["Manana tanàna tsy misy trano aho, renirano tsy misy rano.|J'ai des villes sans maisons et des rivières sans eau.|I have cities without houses and rivers without water.","Sarintany|Une carte|A map","Nofy|Un rêve|A dream","Tany efitra|Un désert|A desert","Sary|Un tableau|A painting"],
 ["Mitondra ny tranoko eo ambony lamosina aho ary mandeha miadana.|Je porte ma maison sur mon dos et j'avance lentement.|I carry my house on my back and move slowly.","Sokatra|Une tortue|A tortoise","Sahona|Une grenouille|A frog","Voay|Un crocodile|A crocodile","Bitro|Un lapin|A rabbit"],
 ["Manao tantely aho.|Je fabrique du miel.|I make honey.","Renitantely|Une abeille|A bee","Lolo|Un papillon|A butterfly","Vitsika|Une fourmi|An ant","Lalitra|Une mouche|A fly"],
 ["Mazava aho amin'ny alina, manova endrika.|Je brille la nuit et je change de forme.|I shine at night and change shape.","Volana|La lune|The moon","Masoandro|Le soleil|The sun","Jiro|Une ampoule|A bulb","Rahona|Un nuage|A cloud"],
 ["Jereo aho dia ho hitanao ny tenanao.|Regarde-moi et tu te verras.|Look at me and you will see yourself.","Fitaratra|Un miroir|A mirror","Varavarankely|Une fenêtre|A window","Boky|Un livre|A book","Varavarana|Une porte|A door"],
 ["Miaro anao amin'ny orana aho rehefa sokafana.|Je m'ouvre quand il pleut.|I open when it rains.","Elo|Un parapluie|An umbrella","Varavarana|Une porte|A door","Kiraro|Une chaussure|A shoe","Kitapo|Un sac|A bag"],
 ["Vato telo mitondra ny vilany aho.|Je suis fait de trois pierres et je porte la marmite.|I am made of three stones and I carry the cooking pot.","Toko|Le foyer à trois pierres|The three-stone hearth","Latabatra|Une table|A table","Seza|Un tabouret|A stool","Trano|Une cuisine|A kitchen"]
]);
/* mifandraisa: sary + fanazavana */
const ASSOC=[["🐝","🍯"],["🐄","🥛"],["🔑","🔒"],["🌧️","☂️"],["✏️","📓"],["🐔","🥚"],["🕷️","🕸️"],["🐑","🧶"],["🌳","🍃"],["🦷","🦠"],["✉️","📮"],["🧵","👗"],["⚽","🥅"],["🎣","🐟"],["🚂","🛤️"],["⛵","🌊"],["✈️","☁️"],["👁️","👓"],["🦶","👟"],["✋","🧤"],["🌱","💧"],["🔥","🚒"],["🤒","🌡️"],["👩‍🍳","🍳"],["👨‍🌾","🚜"],["👩‍⚕️","💉"],["🎨","🖌️"],["🛏️","😴"],["🍚","🥄"],["☕","🫘"],["🐒","🍌"],["🐕","🦴"],["🐁","🧀"],["🌙","⭐"],["📷","🖼️"],["🔨","🔩"]];
const assocBank=()=>ASSOC.map(([a,b],i)=>({id:"a"+i,img:a,q:S("Inona no mifandray amin'ity sary ity?|Qu'est-ce qui va avec cette image ?|What goes with this picture?"),r:same(b),
  w:others(same(b),ASSOC.map(x=>same(x[1]))),e:fill(S("{0} miaraka amin'ny {1}.|{0} va avec {1}.|{0} goes with {1}."),a,b)}));
const WHO=rows("w",[
 ["Gidro · Madagasikara · rambo misy tsipika|Lémurien · Madagascar · queue rayée|Lemur · Madagascar · ringed tail","Maky|Le maki catta|The ring-tailed lemur","Fosa|Le fossa|The fossa","Trandraka|Le tenrec|The tenrec","Aye-aye"],
 ["Lava vozona · Afrika · tasy|Long cou · Afrique · taches|Long neck · Africa · spots","Zirafy|La girafe|The giraffe","Zebra|Le zèbre|The zebra","Liona|Le lion|The lion","Rameva|Le chameau|The camel"],
 ["Manidina · alina · mandry mivadika|Vole · la nuit · dort la tête en bas|Flies · at night · sleeps upside down","Ramanavy|La chauve-souris|The bat","Vorondolo|Le hibou|The owl","Lolo|Le papillon|The butterfly","Voromahery|L'aigle|The eagle"],
 ["Vava lava · haingory · mavesa-kitroka|Trompe · grandes oreilles · très lourd|Trunk · big ears · very heavy","Elefanta|L'éléphant|The elephant","Hipopotama|L'hippopotame|The hippo","Trozona|La baleine|The whale","Omby|Le zébu|The zebu"],
 ["Manoro lalana ny marary|Il soigne les malades|Treats sick people","Dokotera|Le médecin|The doctor","Mpampianatra|L'enseignant|The teacher","Mpamboly|L'agriculteur|The farmer","Mpanjono|Le pêcheur|The fisherman"],
 ["Manao mofo isa-maraina|Il fait le pain|Bakes bread","Mpanao mofo|Le boulanger|The baker","Mpivaro-kena|Le boucher|The butcher","Mpandrafitra|Le menuisier|The carpenter","Mpanjaitra|Le tailleur|The tailor"],
 ["Miasa hazo, manao fanaka|Il travaille le bois et fabrique des meubles|Works with wood and makes furniture","Mpandrafitra|Le menuisier|The carpenter","Mpanefy|Le forgeron|The blacksmith","Mpanao trano|Le maçon|The mason","Mpandoko|Le peintre|The painter"],
 ["Mampianatra ao an-tsekoly|Il fait la classe à l'école|Teaches at school","Mpampianatra|L'enseignant|The teacher","Mpianatra|L'élève|The pupil","Dokotera|Le médecin|The doctor","Polisy|Le policier|The police officer"],
 ["Manjono amin'ny lakana|Il pêche en pirogue|Fishes from a canoe","Mpanjono|Le pêcheur|The fisherman","Mpamboly|L'agriculteur|The farmer","Mpiompy|L'éleveur|The breeder","Mpivarotra|Le commerçant|The trader"],
 ["Mamily fiaramanidina|Il pilote un avion|Flies a plane","Mpanamory|Le pilote|The pilot","Mpamily|Le chauffeur|The driver","Tantsambo|Le marin|The sailor","Injeniera|L'ingénieur|The engineer"],
 ["Mavo · lava · tian'ny gidro|Jaune · allongée · les singes l'adorent|Yellow · long · monkeys love it","Akondro|La banane|The banana","Manga|La mangue|The mango","Mananasy|L'ananas|The pineapple","Voasary|L'orange|The orange"],
 ["Tsilo ety ivelany · satroka maitso|Peau à écailles · couronne de feuilles|Scaly skin · leafy crown","Mananasy|L'ananas|The pineapple","Voanio|La noix de coco|The coconut","Paoma|La pomme|The apple","Voaloboka|Le raisin|The grape"],
 ["Hazo lehibe · matavy vatany · Morondava|Arbre géant · tronc énorme · Morondava|Giant tree · huge trunk · Morondava","Reniala|Le baobab|The baobab","Ravinala|L'arbre du voyageur|The traveller's tree","Rofia|Le raphia|The raffia palm","Kininina|L'eucalyptus|The eucalyptus"],
 ["Ravina toy ny kofehy · mariky ny firenena|Arbre en éventail · emblème de Madagascar|Fan-shaped plant · emblem of Madagascar","Ravinala|Le ravenala|The ravenala","Reniala|Le baobab|The baobab","Volotsangana|Le bambou|Bamboo","Voanio|Le cocotier|The coconut palm"],
 ["Miova loko · maso mihetsika tsirairay|Change de couleur · yeux indépendants|Changes colour · eyes move separately","Tana|Le caméléon|The chameleon","Antsiantsy|L'iguane|The iguana","Sahona|La grenouille|The frog","Bibilava|Le serpent|The snake"],
 ["Planeta misy peratra mazava|Planète aux anneaux bien visibles|Planet with bright rings","Saturne|Saturne|Saturn","Marsa|Mars|Mars","Venosy|Vénus|Venus","Merkiora|Mercure|Mercury"],
 ["Planeta mena|La planète rouge|The red planet","Marsa|Mars|Mars","Jopitera|Jupiter|Jupiter","Venosy|Vénus|Venus","Neptona|Neptune|Neptune"],
 ["Planeta lehibe indrindra|La plus grosse planète|The biggest planet","Jopitera|Jupiter|Jupiter","Saturne|Saturne|Saturn","Tany|La Terre|Earth","Oranosy|Uranus|Uranus"],
 ["Mampiseho ny avaratra|Elle indique le nord|It points north","Kompà|La boussole|The compass","Famantaranandro|La montre|The watch","Maripana|Le thermomètre|The thermometer","Mizàna|La balance|The scales"],
 ["Mandrefy hafanana|Il mesure la température|It measures temperature","Maripana|Le thermomètre|The thermometer","Kompà|La boussole|The compass","Fitsipika|La règle|The ruler","Mizàna|La balance|The scales"],
 ["Mandrefy lanja|Elle mesure la masse|It measures weight","Mizàna|La balance|The scales","Fitsipika|La règle|The ruler","Kompà|La boussole|The compass","Maripana|Le thermomètre|The thermometer"],
 ["Mitsinjo zavatra bitika dia bitika|Il permet de voir de minuscules choses|Lets you see tiny things","Mikraoskaopy|Le microscope|The microscope","Teleskaopy|Le télescope|The telescope","Solomaso|Les lunettes|Glasses","Fitaratra|Le miroir|The mirror"],
 ["Mijery kintana lavitra|Il permet d'observer les étoiles|Used to observe the stars","Teleskaopy|Le télescope|The telescope","Mikraoskaopy|Le microscope|The microscope","Fakantsary|L'appareil photo|The camera","Jiro|La lampe|The lamp"],
 ["Biby lehibe indrindra an-dranomasina, mampinono|Le plus grand animal marin, un mammifère|The largest sea animal, a mammal","Trozona|La baleine|The whale","Antsantsa|Le requin|The shark","Horita|La pieuvre|The octopus","Feso|Le dauphin|The dolphin"],
 ["Tongotra valo · manjaitra harato|Huit pattes · tisse une toile|Eight legs · spins a web","Hala|L'araignée|The spider","Vitsika|La fourmi|The ant","Foza|Le crabe|The crab","Lalitra|La mouche|The fly"],
 ["Voay nify maro · renirano|Longue mâchoire · vit dans les rivières|Long jaws · lives in rivers","Voay|Le crocodile|The crocodile","Sokatra|La tortue|The turtle","Trondro|Le poisson|The fish","Sahona|La grenouille|The frog"],
 ["Mikiakiaka rehefa maraina|Il chante au lever du jour|Crows at dawn","Akoholahy|Le coq|The rooster","Ganagana|Le canard|The duck","Vorondolo|Le hibou|The owl","Alika|Le chien|The dog"],
 ["Manome volon'ondry|Il donne de la laine|Gives wool","Ondry|Le mouton|The sheep","Osy|La chèvre|The goat","Kisoa|Le porc|The pig","Soavaly|Le cheval|The horse"],
 ["Mitondra taratasy|Il distribue le courrier|Delivers the mail","Mpizara taratasy|Le facteur|The postman","Mpivarotra|Le commerçant|The trader","Mpamily|Le chauffeur|The driver","Mpanoratra|L'écrivain|The writer"],
 ["Mamono afo|Il éteint les incendies|Puts out fires","Mpamono afo|Le pompier|The firefighter","Polisy|Le policier|The police officer","Miaramila|Le soldat|The soldier","Dokotera|Le médecin|The doctor"],
 ["Mitsabo nify|Il soigne les dents|Takes care of teeth","Mpitsabo nify|Le dentiste|The dentist","Mpitsabo maso|L'ophtalmologue|The eye doctor","Mpampivelona|La sage-femme|The midwife","Mpivarotra fanafody|Le pharmacien|The pharmacist"]
]);
const TF=[
 [1,"Mangotraka amin'ny 100 °C eo ho eo ny rano eo amin'ny haavon'ny ranomasina.|Au niveau de la mer, l'eau bout à environ 100 °C.|At sea level, water boils at about 100 °C."],
 [1,"Mivaingana amin'ny 0 °C ny rano madio.|L'eau pure gèle à 0 °C.|Pure water freezes at 0 °C."],
 [0,"Manana tongotra 6 ny hala.|Une araignée a 6 pattes.|A spider has 6 legs."],
 [1,"Manana tongotra 6 ny bibikely (insecte).|Un insecte a 6 pattes.|An insect has 6 legs."],
 [0,"Ny masoandro no mihodina manodidina ny tany.|Le Soleil tourne autour de la Terre.|The Sun orbits the Earth."],
 [0,"Trondro ny trozona.|La baleine est un poisson.|A whale is a fish."],
 [1,"Mampinono ny ramanavy.|La chauve-souris est un mammifère.|A bat is a mammal."],
 [0,"Ao Azia ny renirano Nil.|Le Nil est en Asie.|The Nile is in Asia."],
 [0,"Manana lafiny 4 ny telolafy.|Un triangle a 4 côtés.|A triangle has 4 sides."],
 [1,"180° ny fitambaran'ny zoron'ny telolafy (géométrie plane).|La somme des angles d'un triangle plan est 180°.|The angles of a flat triangle add up to 180°."],
 [1,"Ny gidro dia hita voajanahary eto Madagasikara sy Kaomoro ihany.|Les lémuriens vivent à l'état sauvage seulement à Madagascar et aux Comores.|Lemurs live in the wild only in Madagascar and the Comoros."],
 [0,"Planeta akaiky indrindra ny masoandro i Venosy.|Vénus est la planète la plus proche du Soleil.|Venus is the closest planet to the Sun."],
 [1,"Misy 366 andro ny taona tsy mifanitsy (bissextile).|Une année bissextile compte 366 jours.|A leap year has 366 days."],
 [0,"Misy 100 minitra ny adiny iray.|Une heure compte 100 minutes.|An hour has 100 minutes."],
 [1,"Manome oxygène ny zavamaniry rehefa manao photosynthèse.|Les plantes rejettent de l'oxygène pendant la photosynthèse.|Plants release oxygen during photosynthesis."],
 [1,"Misy 12 volana ny taona iray.|Une année compte 12 mois.|A year has 12 months."],
 [0,"Misy 8 andro ny herinandro iray.|Une semaine compte 8 jours.|A week has 8 days."],
 [1,"Misy 24 ora ny andro iray.|Une journée compte 24 heures.|A day has 24 hours."],
 [1,"1 000 metatra ny 1 kilaometatra.|1 kilomètre vaut 1 000 mètres.|1 kilometre is 1,000 metres."],
 [0,"100 grama ny 1 kilao.|1 kilogramme vaut 100 grammes.|1 kilogram is 100 grams."],
 [1,"Isa voalohany (premier) ny 2.|2 est un nombre premier.|2 is a prime number."],
 [0,"Isa voalohany (premier) ny 9.|9 est un nombre premier.|9 is a prime number."],
 [1,"Manana lafiny 6 ny hexagone.|Un hexagone a 6 côtés.|A hexagon has 6 sides."],
 [0,"Manana lafiny 7 ny pentagone.|Un pentagone a 7 côtés.|A pentagon has 7 sides."],
 [1,"Miposaka any atsinanana ny masoandro.|Le Soleil se lève à l'est.|The Sun rises in the east."],
 [0,"Kintana ny volana.|La Lune est une étoile.|The Moon is a star."],
 [1,"Kintana ny masoandro.|Le Soleil est une étoile.|The Sun is a star."],
 [1,"Mampiasa branchie ny trondro mba hiaina.|Les poissons respirent avec des branchies.|Fish breathe with gills."],
 [0,"Mampinono ny vorona.|Les oiseaux allaitent leurs petits.|Birds feed their young with milk."],
 [1,"Ny ankamaroan'ny velaran'ny Tany dia rakotra rano.|L'eau couvre la plus grande partie de la surface de la Terre.|Water covers most of the Earth's surface."],
 [1,"H₂O no raikipohy simikan'ny rano.|La formule chimique de l'eau est H₂O.|The chemical formula of water is H₂O."],
 [0,"Manondro ny atsinanana foana ny fanjaitry ny kompà.|L'aiguille d'une boussole indique toujours l'est.|A compass needle always points east."],
 [1,"Octet iray dia misy bit 8.|Un octet contient 8 bits.|A byte has 8 bits."]
];
function tfBank(){
  const V=S("Marina|Vrai|True"),F=S("Diso|Faux|False");
  const mk=(id,t,s,e)=>({id,q:s,r:t?V:F,w:[t?F:V],e:e||fill(S("{0}|{0}|{0}"),t?V:F),keep:false});
  const out=TF.map(([t,s],i)=>mk("t"+i,t,S(s)));
  const caps=CT.filter(c=>c.cap);
  for(const c of caps){
    const e=fill(S("{0} no renivohitr'i {1}.|La capitale de ce pays ({1}) est {0}.|The capital of {1} is {0}."),c.cap,c.n);
    const x=mix(caps.filter(y=>y!==c))[0].cap;
    const st=v=>fill(S("{0} no renivohitr'i {1}.|La capitale de ce pays ({1}) est {0}.|The capital of {1} is {0}."),v,c.n);
    out.push(mk("y"+c.k,1,st(c.cap),e),mk("z"+c.k,0,st(x),e));
  }
  for(const c of CT)if(!TWO.has(c.k)){
    const st=k=>fill(S("Ao {1} i {0}.|Ce pays ({0}) se trouve sur ce continent : {1}.|{0} is in {1}."),c.n,CONT[k]);
    out.push(mk("u"+c.k,1,st(c.c),st(c.c)),mk("v"+c.k,0,st(mix(Object.keys(CONT).filter(k=>k!==c.c))[0]),st(c.c)));
  }
  for(const x of EL){
    const st=s=>fill(S("{0} no marika simikan'ny {1}.|Le symbole chimique de l'élément « {1} » est {0}.|The chemical symbol of {1} is {0}."),s,x.n);
    out.push(mk("m"+x.sym,1,st(x.sym),st(x.sym)),mk("n"+x.sym,0,st(mix(EL.filter(y=>y!==x))[0].sym),st(x.sym)));
  }
  return out;
}

/* Teny sy sary: emoji|mg|fr|en */
const WD=("🏠|trano|maison|house;🏫|sekoly|école|school;🏞️|renirano|rivière|river;⛰️|tendrombohitra|montagne|mountain;📖|boky|livre|book;🍚|vary|riz|rice;🛶|lakana|pirogue|canoe;💧|rano|eau|water;🌳|hazo|arbre|tree;"+
"🐕|alika|chien|dog;🐈|saka|chat|cat;🐄|omby|zébu|zebu;🐓|akoho|poulet|chicken;🐟|trondro|poisson|fish;🐦|vorona|oiseau|bird;☀️|masoandro|soleil|sun;🌙|volana|lune|moon;⭐|kintana|étoile|star;🌧️|orana|pluie|rain;"+
"🌬️|rivotra|vent|wind;🔥|afo|feu|fire;🛣️|lalana|route|road;🦶|tongotra|pied|foot;👁️|maso|œil|eye;👂|sofina|oreille|ear;👃|orona|nez|nose;👄|vava|bouche|mouth;🦷|nify|dent|tooth;🥛|ronono|lait|milk;"+
"🥚|atody|œuf|egg;🧂|sira|sel|salt;🍬|vatomamy|bonbon|candy;🍞|mofo|pain|bread;🥩|hena|viande|meat;🌸|voninkazo|fleur|flower;🪑|seza|chaise|chair;🛏️|fandriana|lit|bed;🚪|varavarana|porte|door;"+
"🖊️|penina|stylo|pen;📄|taratasy|papier|paper;🖼️|sary|image|picture;🌲|ala|forêt|forest;🌊|ranomasina|mer|sea;🏝️|nosy|île|island;☁️|rahona|nuage|cloud;❤️|fo|cœur|heart;🐘|elefanta|éléphant|elephant;🦒|zirafy|girafe|giraffe;"+
"🐢|sokatra|tortue|turtle;🐍|bibilava|serpent|snake;🐁|voalavo|rat|rat;🐖|kisoa|cochon|pig;🐑|ondry|mouton|sheep;🐐|osy|chèvre|goat;🐎|soavaly|cheval|horse;🐝|renitantely|abeille|bee;🦋|lolo|papillon|butterfly;🕷️|hala|araignée|spider;"+
"🐸|sahona|grenouille|frog;🐊|voay|crocodile|crocodile;🦁|liona|lion|lion;🐒|gidro|singe|monkey;🦆|ganagana|canard|duck;🐇|bitro|lapin|rabbit;🐜|vitsika|fourmi|ant;🦟|moka|moustique|mosquito;🐙|horita|pieuvre|octopus;"+
"🦀|foza|crabe|crab;🐳|trozona|baleine|whale;🦈|antsantsa|requin|shark;🍌|akondro|banane|banana;🍍|mananasy|ananas|pineapple;🥭|manga|mangue|mango;🍊|voasary|orange|orange;🍎|paoma|pomme|apple;🍇|voaloboka|raisin|grapes;🥥|voanio|noix de coco|coconut;"+
"🍅|voatabia|tomate|tomato;🥕|karaoty|carotte|carrot;🧅|tongolo|oignon|onion;🥔|ovy|pomme de terre|potato;🌽|katsaka|maïs|corn;🥜|voanjo|cacahuète|peanut;🌶️|sakay|piment|chili;☕|kafe|café|coffee;🍯|tantely|miel|honey;🚗|fiara|voiture|car;"+
"🚲|bisikileta|vélo|bicycle;✈️|fiaramanidina|avion|plane;🚂|fiarandalamby|train|train;🚢|sambo|bateau|ship;⚽|baolina|ballon|ball;⌚|famantaranandro|montre|watch;🔑|fanalahidy|clé|key;☂️|elo|parapluie|umbrella;👓|solomaso|lunettes|glasses;👕|akanjo|vêtement|shirt;"+
"👞|kiraro|chaussure|shoe;👒|satroka|chapeau|hat;💰|vola|argent|money;✂️|hety|ciseaux|scissors;🔪|antsy|couteau|knife;🥄|sotro|cuillère|spoon;🍽️|lovia|assiette|plate;🕯️|labozia|bougie|candle;📞|telefaonina|téléphone|telephone;💻|solosaina|ordinateur|computer;"+
"📺|fahitalavitra|télévision|television;🌈|avana|arc-en-ciel|rainbow;⚡|tselatra|éclair|lightning;🌋|volkano|volcan|volcano;🌵|raketa|cactus|cactus;🗺️|sarintany|carte|map;🎒|kitapo|sac|bag;🧺|harona|panier|basket;🌱|zavamaniry|plante|plant;🍃|ravina|feuille|leaf;⛺|lay|tente|tent;🌉|tetezana|pont|bridge;⚓|vatofantsika|ancre|anchor;🔔|lakolosy|cloche|bell;🥁|amponga|tambour|drum;🎸|gitara|guitare|guitar;🎺|trompetra|trompette|trumpet;🧹|kifafa|balai|broom;🧼|savony|savon|soap;💊|fanafody|médicament|medicine;🧠|atidoha|cerveau|brain;🦴|taolana|os|bone;👅|lela|langue|tongue;✋|tanana|main|hand;👶|zazakely|bébé|baby;👑|satroboninahitra|couronne|crown;💍|peratra|bague|ring;🎁|fanomezana|cadeau|gift;🏥|hopitaly|hôpital|hospital;⛪|fiangonana|église|church;🚌|bisy|autobus|bus;🏍️|môtô|moto|motorcycle;🚜|traktera|tracteur|tractor;🐌|sifotra|escargot|snail;🦎|androngo|lézard|lizard;🦉|vorondolo|hibou|owl;🐬|feso|dauphin|dolphin;🍠|vomanga|patate douce|sweet potato;🥒|kaonkombra|concombre|cucumber;🍆|baranjely|aubergine|eggplant;🥬|anana|légumes verts|leafy greens;💡|jiro|ampoule|light bulb;✉️|valopy|enveloppe|envelope;🧢|kasikety|casquette|cap;👗|akanjo lava|robe|dress;🧦|ba kiraro|chaussettes|socks;👖|pataloha|pantalon|trousers;🌻|tanamasoandro|tournesol|sunflower")
.split(";").map(s=>{const [img,...n]=s.split("|");return {img,n}});
const imgBank=()=>WD.map((x,i)=>Q("i"+i,S("Inona ity?|Qu'est-ce que c'est ?|What is this?"),x.n,others(x.n,WD.map(y=>y.n)),fill(S("{0}|{0}|{0}"),x.n),x.img));
/* teny ho an'ny Pendu / Mots mélangés / Mots cachés: litera A-Z ihany */
const plain=s=>s.replace(/œ/g,"oe").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();
const wordList=(min,max)=>WD.flatMap((x,i)=>x.n.map((w,l)=>({id:l+":"+i,l,w:plain(w),x}))).filter(o=>/^[A-Z]+$/.test(o.w)&&o.w.length>=min&&o.w.length<=max);
const LN=[S("teny malagasy|mot malgache|Malagasy word"),S("teny frantsay|mot français|French word"),S("teny anglisy|mot anglais|English word")];
const hint=o=>H("div",{style:"background:#f1f5f9;border-radius:12px;padding:10px;text-align:center"},H("div",{style:"font-size:36px"},o.x.img),tri(LN[o.l]));

/* ====================== LALAO ====================== */
function kids(title,fn){show(head(title),...[[W.kids,0],[W.teens,1],[W.adults,2]].map(([n,i])=>wide(n,()=>fn(i))))}

/* Kajy */
function mathItem(lv,ops){
  const max=[10,50,500][lv];const op=ops[rnd(ops.length)];let a=1+rnd(max),b=1+rnd(max),r;
  if(op==="+")r=a+b;
  else if(op==="-"){if(b>a)[a,b]=[b,a];r=a-b}
  else if(op==="×"){a=2+rnd(lv===2?24:11);b=2+rnd(lv===2?24:11);r=a*b}
  else{b=2+rnd(lv===2?24:9);r=2+rnd(lv===2?40:10);a=b*r}
  const set=new Set([r]);while(set.size<4){const v=r+rnd(11)-5;if(v>=0)set.add(v)}
  set.delete(r);
  return {id:a+op+b,q:same(a+" "+op+" "+b+" = ?"),r:same(String(r)),w:[...set].map(v=>same(String(v))),e:same(a+" "+op+" "+b+" = "+r)};
}
const gen=(n,f)=>{const m=new Map();for(let t=0;m.size<n&&t<n*20;t++){const x=f();m.set(x.id,x)}return [...m.values()]};
const calcul=()=>kids(S("Kajy an-tsaina|Calcul mental|Mental maths"),lv=>{
  const ops=[["+","-"],["+","-","×","÷"],["+","-","×","÷"]][lv];
  quiz("calc"+lv,gen(120,()=>mathItem(lv,ops)),calcul,{cat:"logic"});
});
/* Quiz progressif: miakatra tsikelikely */
function progressive(){
  const bank=[];[0,1,2].forEach(lv=>gen(60,()=>mathItem(lv,lv?["+","-","×","÷"]:["+","-"])).forEach(x=>bank.push({...x,id:lv+x.id,lv})));
  const ids=[0,0,0,1,1,1,1,2,2,2];
  const chosen=[];[0,1,2].forEach(lv=>{const pool=bank.filter(x=>x.lv===lv);pick("prog",pool.map(x=>x.id),ids.filter(v=>v===lv).length).forEach(id=>chosen.push(pool.find(x=>x.id===id)))});
  quiz("prog",chosen,progressive,{cat:"quiz",sort:x=>x.lv});
}
function suite(){
  const bank=gen(120,()=>{
    const a=1+rnd(12),d=2+rnd(8),g=rnd(3)===0;
    const s=range(5).map(i=>g?a*Math.pow(2,i):a+d*i),r=s[4],step=r-s[3];
    const why=g?S("Avo roa heny isaky ny dingana (× 2).|On multiplie par 2 à chaque étape.|Each step multiplies by 2."):fill(S("Ampiana {0} isaky ny dingana.|On ajoute {0} à chaque étape.|Each step adds {0}."),d);
    return Q((g?"g":"a")+a+"_"+d,same(s.slice(0,4).join(", ")+", ?"),same(""+r),[r+1,r-1,r+step].map(v=>same(""+v)),why);
  });
  quiz("suite",bank,suite,{cat:"logic"});
}
function casse(){
  const F=["🍎","🍌","🥭","🍍","🍊","🍇"];
  const bank=gen(120,()=>{const [x,y]=mix([...F]),a=2+rnd(9),b=2+rnd(9);
    return Q(x+y+a+"_"+b,same(x+" + "+x+" = "+2*a+"\n"+x+" + "+y+" = "+(a+b)+"\n"+y+" = ?"),same(""+b),[b+1,b+a,b+11].map(v=>same(""+v)),
      same(x+" = "+a+" , "+y+" = "+(a+b)+" − "+a+" = "+b))});
  quiz("casse",bank,casse,{cat:"logic"});
}
const mixedBank=()=>[].concat(geoBank(),flagBank(),elBank(),RIDDLES,WHO);
const quizMixed=()=>quiz("mixed",mixedBank(),quizMixed,{cat:"quiz"});
const vraiFaux=()=>quiz("tf",tfBank(),vraiFaux,{cat:"quiz"});
const devinettes=()=>quiz("riddle",RIDDLES,devinettes,{cat:"other"});
const pays=()=>quiz("country",flagBank().concat(geoBank().filter(x=>x.id[0]==="p")),pays,{cat:"quiz"});
const pictureBank=()=>imgBank().concat(flagBank());
const image=()=>quiz("image",pictureBank(),image,{cat:"other"});
const assoc=()=>quiz("assoc",assocBank(),assoc,{cat:"other"});
const geo=()=>quiz("geo",geoBank(),geo,{cat:"quiz"});
const qui=()=>quiz("who",WHO,qui,{cat:"logic"});

function memoire(){
  const my=++run;
  const E=mix([..."🐶🐱🐘🦋🌺🍌🚗⚽🐢🍍🌵⭐🔑🎒🐝🦀"]).slice(0,8),cards=mix(E.concat(E));
  let open=[],moves=0,found=0,lock=true;
  const info=note();const count=()=>say(info,one(W.moves),big(String(moves)));count();
  const after=note();
  const els=cards.map((c,i)=>btn(c,()=>{
    const el=els[i];if(lock||el.textContent!=="❓")return;
    el.textContent=c;open.push(el);if(open.length<2)return;
    moves++;count();const [a,b]=open;open=[];
    if(a.textContent===b.textContent){if(++found===8){say(after,hr(W.win));reward("mem",5);end(after,memoire)}return}
    lock=true;setTimeout(()=>{a.textContent=b.textContent="❓";lock=false},800);
  },";font-size:28px"));
  show(hd(S("Tadidio ny sary, avy eo tadiavo ny mitovy.|Mémorisez les images puis trouvez les paires.|Memorise the pictures, then find the pairs.")),grid(4,...els),info,after);
  setTimeout(()=>{if(my!==run)return;els.forEach(e=>e.textContent="❓");lock=false},3000);
}
function pendu(){
  const bank=wordList(3,14),id=pick("pendu",bank.map(o=>o.id),1)[0],o=bank.find(x=>x.id===id);remember("pendu",id);
  const used=new Set();let err=0,over=false;
  const word=note(),info=note();
  const keys=[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(l=>btn(l,()=>{
    const k=keys[l.charCodeAt(0)-65];if(k.disabled||over)return;
    k.disabled=true;k.style.opacity=".3";used.add(l);if(!o.w.includes(l))err++;draw();
  },";padding:10px 0"));
  const draw=()=>{
    const won=[...o.w].every(l=>used.has(l));
    say(word,big([...o.w].map(l=>used.has(l)||err>=6?l:"_").join(" ")));
    if(won||err>=6){
      over=true;say(info,head(won?W.win:W.lose),tri(o.x.n),reportBtn("pendu",id,o.x.n.join(" / ")));
      if(won)reward("pendu",3,"pendu:"+id);end(info,pendu);
    }else say(info,H("div",null,"❤️ ".repeat(6-err)+"🖤 ".repeat(err)));
  };
  show(hd(S("Tadiavo ny teny, litera tsirairay (tsy asiana tsindrim-peo).|Trouvez le mot lettre par lettre (sans accents).|Find the word one letter at a time (no accents).")),hint(o),word,info,grid(7,...keys));draw();
}
function melange(){
  const bank=wordList(4,10),id=pick("anagram",bank.map(o=>o.id),1)[0],o=bank.find(x=>x.id===id);remember("anagram",id);
  const w=o.w;let x=w;for(let t=0;t<30&&x===w;t++)x=mix([...w]).join("");
  let cur="",over=false;const out=big("…"),m=note();
  const reset=()=>{if(over)return;cur="";out.textContent="…";say(m);keys.forEach(k=>{k.disabled=false;k.style.opacity=1})};
  const keys=[...x].map(l=>btn(l,()=>{}));
  keys.forEach(k=>k.addEventListener("click",()=>{if(k.disabled||over)return;k.disabled=true;k.style.opacity=".3";cur+=k.textContent;out.textContent=cur;
    if(cur.length===w.length){if(cur===w){over=true;say(m,hr(W.win),tri(o.x.n),reportBtn("anagram",id,o.x.n.join(" / ")));reward("other",3,"anagram:"+id);end(m,melange)}
      else say(m,head(S("Mbola diso, fafao dia andramo indray.|Ce n'est pas ça, effacez et réessayez.|Not quite, erase and try again.")))}}));
  show(hd(S("Alaharo ireo litera.|Remettez les lettres dans l'ordre.|Put the letters in order.")),hint(o),out,grid(5,...keys),grid(1,btn("⌫",reset)),m);
}
function motsCaches(depth=0){
  const N=8,lang=rnd(3);
  const bank=wordList(3,7).filter(o=>o.l===lang);
  const chosen=pick("search"+lang,bank.map(o=>o.id),4).map(id=>bank.find(o=>o.id===id)).filter(Boolean);
  const words=chosen.map(o=>o.w);
  let g=null;
  if(words.length)for(let tries=0;tries<200&&!g;tries++){
    const t=Array(N*N).fill("");let ok=true;
    for(const w of words){
      let placed=false;
      for(let k=0;k<100&&!placed;k++){
        const v=rnd(2),line=rnd(N),p=rnd(N-w.length+1),ids=[...w].map((c,j)=>v?(p+j)*N+line:line*N+p+j);
        if(ids.every((n,j)=>!t[n]||t[n]===w[j])){ids.forEach((n,j)=>t[n]=w[j]);placed=true}
      }
      if(!placed){ok=false;break}
    }
    if(ok)g=t;
  }
  if(!g){
    /* Tsy nahomby ny famoronana: andramo indray, fa tsy mijanona ny efijery */
    if(depth<5)return motsCaches(depth+1);
    return show(hd(S("Tsy afaka namorona ny tabilao. Andramo indray.|Impossible de générer la grille. Réessayez.|Could not build the grid. Try again.")),wide(W.again,()=>motsCaches()));
  }
  chosen.forEach(o=>remember("search"+lang,o.id));
  const cid="search:"+chosen.map(o=>o.id).join(",");
  let first=null,over=false;const found=new Set(),list=note(),after=note();
  const draw=()=>say(list,...chosen.map(o=>H("div",{style:"border-radius:10px;padding:6px;margin:4px 0;background:"+(found.has(o.w)?"#dcfce7":"#f1f5f9")},H("b",null,(found.has(o.w)?"✅ ":"")+o.w+" "+o.x.img),H("div",{style:"font-size:12px"},o.x.n.join(" · ")))));
  const els=g.map((c,i)=>btn(c||"ABCDEFGHIKLMNOPRSTUVY"[rnd(21)],()=>{
    if(over)return;
    if(first===null){first=i;els[i].style.outline="3px solid #2563eb";return}
    els[first].style.outline="";const a=Math.min(first,i),b=Math.max(first,i);first=null;
    const step=b-a<N&&Math.floor(a/N)===Math.floor(b/N)?1:(b-a)%N===0?N:0;if(!step)return;
    const ids=[];for(let k=a;k<=b;k+=step)ids.push(k);
    const s=ids.map(k=>els[k].textContent).join("");if(!words.includes(s)||found.has(s))return;
    found.add(s);ids.forEach(k=>els[k].style.setProperty("background","#86efac","important"));draw();
    if(found.size===words.length){over=true;say(after,hr(W.win));reward("other",3,cid);end(after,()=>motsCaches())}
  },";padding:9px 0;border-radius:6px"));
  const gr=grid(N,...els);gr.style.gap="3px";
  show(hd(S("Tsindrio ny litera voalohany, avy eo ny farany.|Touchez la première puis la dernière lettre.|Tap the first letter, then the last one.")),head(LN[lang]),gr,after,list);draw();
}
/* Sudoku: valiny tokana ihany */
function sudokuCount(v,limit){
  let best=-1,cand=null;
  for(let i=0;i<81;i++)if(!v[i]){
    const used=new Set();
    for(let k=0;k<9;k++){used.add(v[(i/9|0)*9+k]);used.add(v[k*9+i%9]);used.add(v[((i/27|0)*3+(k/3|0))*9+((i%9)/3|0)*3+k%3])}
    const c=[1,2,3,4,5,6,7,8,9].filter(n=>!used.has(n));
    if(!cand||c.length<cand.length){best=i;cand=c;if(c.length<2)break}
  }
  if(best<0)return 1;
  let n=0;for(const d of cand){v[best]=d;n+=sudokuCount(v,limit-n);v[best]=0;if(n>=limit)break}
  return n;
}
function makeSudoku(holes){
  const p=()=>mix([0,1,2]).flatMap(b=>mix([0,1,2]).map(i=>b*3+i)),R=p(),C=p(),D=mix([1,2,3,4,5,6,7,8,9]);
  const sol=R.flatMap(r=>C.map(c=>D[(r*3+(r/3|0)+c)%9])),v=[...sol];let done=0;
  for(const i of mix(range(81))){if(done>=holes)break;const old=v[i];v[i]=0;if(sudokuCount([...v],2)===1)done++;else v[i]=old}
  return {v,sol};
}
function sudoku(){
  const lvl=(n,holes)=>wide(n,()=>{
    const {v}=makeSudoku(holes),free=new Set(range(81).filter(i=>!v[i]));let sel=-1,won=false;const m=note();
    const els=v.map((x,i)=>{const e=btn(x?String(x):"",()=>{if(!free.has(i)||won)return;if(sel>=0)els[sel].style.outline="";sel=i;e.style.outline="3px solid #2563eb"},
      ";padding:0;height:36px;border-radius:4px;"+((i%9)%3===2?"margin-right:3px;":"")+((i/9|0)%3===2?"margin-bottom:3px;":""));if(free.has(i))e.style.setProperty("color","#2563eb","important");return e});
    const bad=()=>v.some((x,i)=>x&&v.some((y,j)=>i!==j&&x===y&&(i%9===j%9||(i/9|0)===(j/9|0)||((i/27|0)===(j/27|0)&&((i%9)/3|0)===((j%9)/3|0)))));
    const put=d=>{if(sel<0||won)return;v[sel]=d;els[sel].textContent=d||"";
      if(bad())return say(m,head(S("Misy tarehimarika miverina.|Un chiffre est en double.|A digit is repeated.")));
      say(m);if(v.every(Boolean)){won=true;say(m,hr(W.win));reward("logic",5);end(m,sudoku)}};
    const g=grid(9,...els);g.style.gap="2px";
    show(hd(S("Fenoy 1 hatramin'ny 9: tsy miverina isaky ny andalana, tsanganana ary efajoro.|Placez 1 à 9 sans répétition par ligne, colonne et carré.|Place 1 to 9 with no repeat in any row, column or box.")),g,grid(5,...[1,2,3,4,5,6,7,8,9].map(d=>btn(String(d),()=>put(d))),btn("⌫",()=>put(0))),m);
  });
  show(head(same("Sudoku")),lvl(W.easy,32),lvl(W.mid,42),lvl(W.hard,50));
}
function laby(){
  const N=9,w=range(N*N).map(()=>new Set()),seen=new Set([0]),st=[0];
  const near=i=>[i%N?i-1:-1,i%N<N-1?i+1:-1,i-N,i+N].filter(j=>j>=0&&j<N*N);
  while(st.length){const c=st[st.length-1],n=mix(near(c).filter(j=>!seen.has(j)))[0];if(n===undefined){st.pop();continue}w[c].add(n);w[n].add(c);seen.add(n);st.push(n)}
  let pos=0,won=false;const after=note();
  const cells=w.map((o,i)=>H("div",{style:"aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-style:solid;border-color:#0f172a;border-width:"+[i-N,i%N<N-1?i+1:-1,i+N,i%N?i-1:-1].map(j=>o.has(j)?"0":"1px").join(" ")}));
  const draw=()=>cells.forEach((c,i)=>c.textContent=i===pos?"🔵":i===N*N-1?"🏁":"");
  const go=d=>{const j=pos+d;if(won||!w[pos].has(j))return;pos=j;draw();if(pos===N*N-1){won=true;say(after,hr(W.win));reward("other",3);end(after,laby)}};
  const g=grid(N,...cells);g.style.gap="0";
  show(hd(S("Ento any amin'ny 🏁 ny 🔵.|Amenez le 🔵 jusqu'au 🏁.|Bring the 🔵 to the 🏁.")),g,grid(3,H("span"),btn("⬆️",()=>go(-N)),H("span"),btn("⬅️",()=>go(-1)),btn("⬇️",()=>go(N)),btn("➡️",()=>go(1))),after);draw();
}
function simon(){
  const my=++run,C=["🔴","🟢","🔵","🟡"],seq=[];let k=0,lock=true;const s=note(),lamp=big("⚫"),after=note();
  const play=()=>{lock=true;seq.push(rnd(4));k=0;s.textContent=seq.length;
    seq.forEach((c,i)=>setTimeout(()=>{if(my!==run)return;lamp.textContent=C[c];setTimeout(()=>{lamp.textContent="⚫";if(i===seq.length-1)lock=false},450)},700*i+600))};
  show(hd(S("Jereo ny loko, avy eo avereno araka ny filaharany.|Regardez les couleurs puis répétez dans le même ordre.|Watch the colours, then repeat them in order.")),s,lamp,
    grid(2,...C.map((c,i)=>btn(c,()=>{if(lock)return;
      if(seq[k]!==i){lock=true;say(after,hr(W.lose),hr(W.score),big(String(seq.length-1)));reward("logic",Math.min(5,seq.length-1));return end(after,simon)}
      if(++k===seq.length){lock=true;setTimeout(()=>{if(my===run)play()},400)}},";font-size:40px"))),after);play();
}
function diff(){
  const E=[..."🐶🐱🐘🦋🌺🍌🚗⚽🎈🍎🐢🌵"],a=range(16).map(()=>E[rnd(E.length)]),b=[...a],d=new Set(mix(range(16)).slice(0,3));
  d.forEach(i=>b[i]=mix(E.filter(x=>x!==a[i]))[0]);let n=0;const m=note();const c=()=>say(m,big(n+" / 3"));c();
  const top=grid(4,...a.map(x=>H("div",{style:"text-align:center;font-size:26px;padding:6px 0"},x)));
  show(hd(S("Tadiavo ny fahasamihafana 3, tsindrio ao amin'ny sary ambany.|Trouvez les 3 différences et touchez-les dans l'image du bas.|Find the 3 differences and tap them in the bottom picture.")),top,H("hr"),
    grid(4,...b.map((x,i)=>btn(x,ev=>{if(!d.delete(i))return;ev.currentTarget.style.outline="3px solid #16a34a";n++;c();if(n===3){say(m,hr(W.win));reward("other",3);end(m,diff)}},";font-size:26px"))),m);
}
function ppc(){
  let me=0,pc=0;const E=["✊","✋","✌️"],score=big("0 - 0"),res=note();
  show(hd(S("Vato ✊ · Taratasy ✋ · Hety ✌️|Pierre ✊ · Papier ✋ · Ciseaux ✌️|Rock ✊ · Paper ✋ · Scissors ✌️")),score,grid(3,...E.map((x,i)=>btn(x,()=>{
    const j=rnd(3),d=(i-j+3)%3;if(d===1)me++;if(d===2)pc++;
    score.textContent=me+" - "+pc;say(res,big(x+" / "+E[j]),head(d===0?W.draw:d===1?W.win:W.lose));
  },";font-size:40px"))),res);
}
function nombre(){
  const t=1+rnd(100);let left=7,over=false;const log=note(),m=note();
  const input=H("input",{type:"number",min:"1",max:"100",inputmode:"numeric",style:"width:100%;box-sizing:border-box;padding:12px;font-size:20px;border-radius:12px;border:1px solid #94a3b8"});
  const tries=big("7");
  const go=()=>{const v=Number(input.value);if(over||!Number.isInteger(v)||v<1||v>100)return;left--;tries.textContent=left;input.value="";
    if(v===t){over=true;say(m,hr(W.win));reward("guess",3)}
    else{log.prepend(H("div",null,v+(v<t?" ⬆️":" ⬇️")));if(!left){over=true;say(m,hr(W.lose),head(fill(S("Ny isa dia {0}.|Le nombre était {0}.|The number was {0}."),t)))}}
    if(over)end(m,nombre)};
  show(hd(S("Tombano ny isa eo anelanelan'ny 1 sy 100 (andrana 7).|Devinez le nombre entre 1 et 100 (7 essais).|Guess the number from 1 to 100 (7 tries).")),tries,input,wide(S("Hamarino|Valider|Check"),go),m,log);
}

/* ---------- Échecs (roque, prise en passant, pat, nulle) ---------- */
const white=p=>p!=="."&&p===p.toUpperCase();
const OR=[[1,0],[-1,0],[0,1],[0,-1]],DG=[[1,1],[1,-1],[-1,1],[-1,-1]],KN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
function attacked(b,sq,byWhite){
  const x=sq%8,y=sq>>3,at=(X,Y)=>X>=0&&X<8&&Y>=0&&Y<8?b[Y*8+X]:null,P=c=>byWhite?c.toUpperCase():c;
  const py=byWhite?y+1:y-1;if(at(x-1,py)===P("p")||at(x+1,py)===P("p"))return true;
  if(KN.some(([dx,dy])=>at(x+dx,y+dy)===P("n")))return true;
  if(OR.concat(DG).some(([dx,dy])=>at(x+dx,y+dy)===P("k")))return true;
  const ray=(dirs,set)=>dirs.some(([dx,dy])=>{let X=x+dx,Y=y+dy,q;while((q=at(X,Y))!==null){if(q!==".")return set.some(c=>q===P(c));X+=dx;Y+=dy}return false});
  return ray(OR,["r","q"])||ray(DG,["b","q"]);
}
/* toetry ny lalao: {b, w, c:"KQkq", ep, half} */
function pseudo(s){
  const {b,w}=s,out=[];
  for(let i=0;i<64;i++){
    const p=b[i];if(p==="."||white(p)!==w)continue;
    const t=p.toLowerCase(),x=i%8,y=i>>3;
    const add=(dx,dy,slide)=>{let X=x+dx,Y=y+dy;while(X>=0&&X<8&&Y>=0&&Y<8){const q=b[Y*8+X];if(q==="."||white(q)!==w)out.push([i,Y*8+X]);if(q!=="."||!slide)break;X+=dx;Y+=dy}};
    if(t==="p"){const f=w?-1:1,j=i+8*f;
      if(b[j]==="."){out.push([i,j]);if(y===(w?6:1)&&b[j+8*f]===".")out.push([i,j+8*f])}
      for(const dx of [-1,1])if(x+dx>=0&&x+dx<8){const k=j+dx;if((b[k]!=="."&&white(b[k])!==w)||k===s.ep)out.push([i,k])}
    }else if(t==="n")KN.forEach(d=>add(d[0],d[1]));
    else{if(t!=="b")OR.forEach(d=>add(d[0],d[1],t!=="k"));if(t!=="r")DG.forEach(d=>add(d[0],d[1],t!=="k"))}
  }
  const r=w?56:0,K=w?"K":"k",R=w?"R":"r";
  if(b[r+4]===K&&!attacked(b,r+4,!w)){
    if(s.c.includes(w?"K":"k")&&b[r+7]===R&&b[r+5]==="."&&b[r+6]==="."&&!attacked(b,r+5,!w))out.push([r+4,r+6]);
    if(s.c.includes(w?"Q":"q")&&b[r]===R&&b[r+1]==="."&&b[r+2]==="."&&b[r+3]==="."&&!attacked(b,r+3,!w))out.push([r+4,r+2]);
  }
  return out;
}
function play(s,[i,j]){
  const b=[...s.b],p=b[i],t=p.toLowerCase(),capture=b[j]!=="."||(t==="p"&&j===s.ep);
  b[j]=p;b[i]=".";
  if(t==="p"&&j===s.ep)b[j+(s.w?8:-8)]=".";
  if(t==="p"&&(j<8||j>55))b[j]=s.w?"Q":"q";
  if(t==="k"&&Math.abs(j-i)===2){const from=j>i?i+3:i-4,to=(i+j)/2;b[to]=b[from];b[from]="."}
  let c=s.c;if(t==="k")c=c.replace(s.w?/[KQ]/g:/[kq]/g,"");
  for(const [sq,f] of [[63,"K"],[56,"Q"],[7,"k"],[0,"q"]])if(i===sq||j===sq)c=c.replace(f,"");
  return {b,w:!s.w,c,ep:t==="p"&&Math.abs(j-i)===16?(i+j)/2:-1,half:capture||t==="p"?0:s.half+1};
}
const inCheck=(s,w)=>attacked(s.b,s.b.indexOf(w?"K":"k"),!w);
const legal=s=>pseudo(s).filter(m=>!inCheck(play(s,m),s.w));
const VAL={p:100,n:300,b:310,r:500,q:900,k:0,".":0};
const evalW=s=>s.b.reduce((a,p)=>a+(p==="."?0:(white(p)?1:-1)*VAL[p.toLowerCase()]),0);
function search(s,d,a,z){
  if(!d)return s.w?evalW(s):-evalW(s);
  const ms=legal(s);if(!ms.length)return inCheck(s,s.w)?-100000-d:0;
  ms.sort((m,n)=>VAL[s.b[n[1]].toLowerCase()]-VAL[s.b[m[1]].toLowerCase()]);
  for(const m of ms){const v=-search(play(s,m),d-1,-z,-a);if(v>=z)return v;if(v>a)a=v}
  return a;
}
function aiMove(s){let best=-Infinity,out=null;for(const m of mix(legal(s))){const v=-search(play(s,m),2,-Infinity,-best);if(v>best){best=v;out=m}}return out}
const bare=b=>{const p=b.filter(x=>x!=="."&&x.toLowerCase()!=="k").map(x=>x.toLowerCase());return p.length===0||(p.length===1&&(p[0]==="b"||p[0]==="n"))};
const start=()=>({b:[..."rnbqkbnrpppppppp"+".".repeat(32)+"PPPPPPPPRNBQKBNR"],w:true,c:"KQkq",ep:-1,half:0});
function echecs(){
  const my=++run;let s=start(),sel=-1,over=false,busy=false,last=[];
  const G={k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"},m=note();
  const els=range(64).map(i=>btn("",()=>{
    if(over||busy)return;
    if(white(s.b[i])){sel=i;return draw()}
    const mv=legal(s).find(([a,b])=>a===sel&&b===i);if(!mv)return;
    s=play(s,mv);sel=-1;last=mv;draw();if(status())return;
    busy=true;setTimeout(()=>{if(my!==run)return;const a=aiMove(s);s=play(s,a);last=a;busy=false;draw();status()},60);
  }));
  function status(){
    const moves=legal(s),chk=inCheck(s,s.w);let msg=null;
    if(!moves.length)msg=chk?(s.w?S("Échec et mat: resy ianao.|Échec et mat : vous avez perdu.|Checkmate: you lose."):S("Échec et mat: nandresy ianao !|Échec et mat : vous avez gagné !|Checkmate: you win!")):S("Pat: sahala.|Pat : match nul.|Stalemate: draw.");
    else if(bare(s.b)||s.half>=100)msg=S("Sahala ny lalao.|Partie nulle.|The game is drawn.");
    if(msg){over=true;say(m,head(msg));end(m,echecs);return true}
    say(m,chk?head(S("Échec! Tandindonin-doza ny mpanjaka.|Échec ! Le roi est menacé.|Check! The king is under attack.")):"");return false;
  }
  function draw(){
    const to=sel<0?[]:legal(s).filter(x=>x[0]===sel).map(x=>x[1]);
    els.forEach((e,i)=>{const p=s.b[i];e.textContent=p==="."?(to.includes(i)?"•":""):G[p.toLowerCase()]+"\uFE0E";
      e.style.cssText=BT+";padding:0;aspect-ratio:1;border-radius:0;font-size:30px";
      e.style.setProperty("background",i===sel?"#facc15":to.includes(i)?"#bef264":last.includes(i)?"#f6f669":(i+(i>>3))%2?"#769656":"#eeeed2","important");
      if(p!=="."){e.style.setProperty("color",white(p)?"#fff":"#000","important");e.style.textShadow=white(p)?"0 0 3px #000,0 0 1px #000":"none"}});
  }
  const g=grid(8,...els);g.style.gap="0";
  show(hd(S("Ianao no fotsy. Tsindrio ny piesy dia ny toerana haleha.|Vous jouez les blancs. Touchez une pièce puis sa case.|You play White. Tap a piece, then its square.")),g,m);draw();
}

/* ---------- Menu ---------- */
/* Torolàlana isaky ny lalao (mg|fr|en) — aseho ny teny nofidin'ny mpampiasa */
const TUTO={
 calcul:"Kajy an-tsaina: safidio ny sokajy, avy eo mamaly ny kajy aseho haingana. Ny valiny marina dia mahazo.|Calcul mental : choisissez la catégorie, puis répondez vite aux calculs affichés. Chaque bonne réponse compte.|Mental maths: pick a level, then answer the sums quickly. Each correct answer counts.",
 memoire:"Fitadidiana: tsindrio karatra roa isan-kerim-potoana. Raha mitovy izy dia miseho; raha tsy mitovy dia miverina ambany. Mahita ny karatra rehetra amin'ny fanandramana vitsy indrindra.|Mémoire : retournez deux cartes à la fois. Si elles sont identiques, elles restent visibles ; sinon elles se retournent. Trouvez toutes les paires en peu de coups.|Memory: flip two cards at a time. If they match they stay open; otherwise they flip back. Find all pairs in as few moves as possible.",
 quizMixed:"Quiz mifangaro: fanontaniana amin'ny lohahevitra samihafa. Safidio ny valiny marina amin'ny safidy. Ny valiny marina dia aseho aorian'ny safidy.|Quiz mixte : des questions sur des thèmes variés. Choisissez la bonne réponse parmi les propositions. La bonne réponse s'affiche après votre choix.|Mixed quiz: questions on many topics. Pick the right answer from the options. The correct answer is shown after you choose.",
 pendu:"Pendu: mitady ny teny litera tsirairay. Litera ao amin'ny teny dia aseho; litera tsy ao amin'ny teny dia mampihena ny fo. Raha very ny fo rehetra dia resy ny teny.|Le pendu : trouvez le mot lettre par lettre. Une bonne lettre est affichée ; une mauvaise vous coûte un cœur. Perdre tous les cœurs = perdu.|Hangman: find the word letter by letter. A right letter appears; a wrong one costs a heart. Lose all hearts and the word is lost.",
 devinettes:"Ankamantatra: vakio ny fanontaniana, avy eo safidio ny valiny mety. Ny fanazavana dia manampy hahatakatra.|Devinettes : lisez la question et choisissez la bonne réponse. L'explication vous aide à comprendre.|Riddles: read the riddle and choose the right answer. The explanation helps you understand.",
 vraiFaux:"Marina sa diso: vakio ny filazana, avy eo safidio raha marina na diso. Ny valiny dia aseho avy hatrany miaraka amin'ny fanazavana.|Vrai ou faux : lisez l'affirmation et dites si elle est vraie ou fausse. La réponse s'affiche aussitôt avec une explication.|True or false: read the statement and say whether it is true or false. The answer appears at once with an explanation.",
 sudoku:"Sudoku: apetraho ny isa 1 ka hatramin'ny 9 tsirairay andalana, tsanganana ary bloc 3×3, tsy misy mitovy. Tsindrio ny cellule, avy eo ny isa.|Sudoku : placez les chiffres de 1 à 9 pour que chaque ligne, colonne et bloc 3×3 en contienne un seul de chaque. Touchez une case puis un chiffre.|Sudoku: fill the grid with 1 to 9 so each row, column and 3×3 box has each digit once. Tap a cell, then a number.",
 motsCaches:"Teny miafina: hitao ny teny efatra ao amin'ny tabilao litera. Tsindrio ny litera voalohany sy ny farany ; ny teny eo anelanelany no voaisy. Eny an-kilemaka na an-tsisiny ihany.|Mots cachés : trouvez les quatre mots dans la grille. Touchez la première lettre puis la dernière : le mot entre les deux est sélectionné. Horizontal ou vertical seulement.|Word search: find the four words in the grid. Tap the first letter, then the last one: the word between them is selected. Horizontal or vertical only.",
 ppc:"Vato-Taratasy-Hety: mifanandrina amin'ny solosaina. Safidio vato, taratasy na hety ; ny vato dia mandresy ny hety, ny hety mandresy ny taratasy, ny taratasy mandresy ny vato.|Pierre-Papier-Ciseaux : affrontez l'ordinateur. Pierre bat ciseaux, ciseaux bat papier, papier bat pierre.|Rock-Paper-Scissors: play against the computer. Rock beats scissors, scissors beat paper, paper beats rock.",
 diff:"Fahasamihafana: jereo ny sary roa ary tadiavo ny fahasamihafana. Tsindrio ny toerana misy fahasamihafana.|Les différences : comparez les deux images et trouvez les différences. Touchez l'endroit où se trouve une différence.|Spot the difference: compare the two pictures and find the differences. Tap where a difference is.",
 melange:"Teny mifangaro: litera mifangaro, alaharo ho teny mety. Tsindrio ny litera araka ny filaharana ; ⌫ dia manala ny farany.|Mots mélangés : remettez les lettres dans le bon ordre pour former le mot. Touchez les lettres dans l'ordre ; ⌫ efface la dernière.|Word scramble: put the letters back in order to make the word. Tap the letters in order; ⌫ erases the last one.",
 casse:"Olana lojika: mamaha olana lojika, filaharana na piozila. Safidio ny valiny marina amin'ny safidy.|Casse-tête logique : résolvez l'énigme, la suite ou le puzzle. Choisissez la bonne réponse.|Brain teaser: solve the logic puzzle, sequence or riddle. Pick the right answer.",
 laby:"Labyrinthe: tadiavo ny lalana hivoahana amin'ny labyrinthe. Mandehana tsikelikely ary aza miverina.|Labyrinthe : trouvez la sortie du labyrinthe. Avancez pas à pas.|Maze: find the way out of the maze. Move step by step.",
 echecs:"Échecs: ianao no mpilalao fotsy. Tsindrio ny piesy, avy eo ny toerana haleha. Tanjona: mamoy ny mpanjaka an'ny mpifanandrina.|Échecs : vous jouez les blancs. Touchez une pièce puis la case d'arrivée. But : mettre le roi adverse échec et mat.|Chess: you play White. Tap a piece, then its destination. Goal: checkmate the opponent's king.",
 suite:"Filaharana lojika: mahita ny singa manaraka amin'ny filaharana araka ny fitsipika. Safidio ny valiny mety.|Suite logique : trouvez l'élément suivant selon la règle. Choisissez la bonne réponse.|Number sequence: find the next item following the rule. Choose the right answer.",
 progressive:"Quiz miakatra: fanontaniana mihasarotra tsikelikely. Mandrosoa araka ny fahaizanao.|Quiz progressif : les questions deviennent de plus en plus difficiles. Avancez à votre rythme.|Progressive quiz: questions get harder step by step. Go at your own pace.",
 pays:"Firenena inona?: mamantatra firenena amin'ny sarintany, saina na renivohitra. Safidio ny valiny marina.|Quel pays ? : identifiez le pays grâce au drapeau, à la carte ou à la capitale. Choisissez la bonne réponse.|Guess the country: identify the country from its flag, map or capital. Pick the right answer.",
 image:"Inona ilay sary?: mamantatra zavatra, biby, toerana na singa aseho amin'ny sary. Safidio ny valiny marina.|Devine l'image : identifiez l'objet, l'animal ou le lieu montré. Choisissez la bonne réponse.|Guess the picture: identify the object, animal or place shown. Pick the right answer.",
 assoc:"Fampifandraisana: mahita ny fifandraisana eo amin'ny zavatra roa aseho amin'ny emoji. Safidio ny valiny mifanaraka.|Associations : trouvez le lien entre les deux éléments en emoji. Choisissez la bonne réponse.|Associations: find the link between the two emoji. Pick the matching answer.",
 geo:"Jeografia: mamantatra toerana, renirano, tendrombohitra na firenena amin'ny sarintany. Safidio ny valiny marina.|Géographie : repérez un lieu, fleuve, montagne ou pays sur la carte. Choisissez la bonne réponse.|Geography: locate a place, river, mountain or country on the map. Pick the right answer.",
 qui:"Iza moa?: mamantatra olona na zavatra amin'ny alalan'ny famantarana. Ampiasao ny fanontaniana sy ny fanoroana hahita ny marina.|Qui est qui ? : identifiez la personne ou l'objet grâce aux indices. Posez les bonnes questions pour trouver.|Who is it?: identify the person or object using clues. Ask the right questions to find it.",
 simon:"Avereno ny filaharana: jereo ny loko na hetsika aseho, avy eo averino araka ny filaharana. Mitombo tsikelikely ny filaharana.|Répète la séquence : regardez les couleurs ou actions, puis reproduisez-les dans le même ordre. La séquence s'allonge peu à peu.|Repeat the sequence: watch the colours or actions, then repeat them in the same order. The sequence grows step by step.",
 nombre:"Tombano ny isa: ny isa dia ao anatin'ny elanelana. Ampidiro tombanana ; ny fanampiana « ambony » na « ambany » dia manampy hahita azy.|Devine le nombre : le nombre se trouve dans un intervalle. Proposez une valeur ; « plus » ou « moins » vous guident.|Guess the number: the number is in a range. Make a guess; 'higher' or 'lower' helps you find it.",
}
const MENU=[
 ["🧮","Kajy an-tsaina|Calcul mental|Mental maths",calcul],["🃏","Fitadidiana|Mémoire|Memory",memoire],["❓","Quiz mifangaro|Quiz mixte|Mixed quiz",quizMixed],
 ["🔤","Pendu|Le pendu|Hangman",pendu],["🧩","Ankamantatra|Devinettes|Riddles",devinettes],["✅","Marina sa diso|Vrai ou faux|True or false",vraiFaux],
 ["🔢","Sudoku",sudoku],["🔎","Teny miafina|Mots cachés|Word search",motsCaches],["✊","Vato-Taratasy-Hety|Pierre-Papier-Ciseaux|Rock-Paper-Scissors",ppc],
 ["👀","Fahasamihafana|Les différences|Spot the difference",diff],["🔀","Teny mifangaro|Mots mélangés|Word scramble",melange],["🧠","Olana lojika|Casse-tête logique|Brain teaser",casse],
 ["🌀","Labyrinthe|Labyrinthe|Maze",laby],["♟️","Échecs|Échecs|Chess",echecs],["➡️","Filaharana|Suite logique|Number sequence",suite],
 ["📈","Quiz miakatra|Quiz progressif|Progressive quiz",progressive],["🏳️","Firenena inona?|Devine le pays|Guess the country",pays],["🖼️","Inona ilay sary?|Devine l'image|Guess the picture",image],
 ["🔗","Fampifandraisana|Associations|Associations",assoc],["🗺️","Jeografia|Géographie|Geography",geo],["🕵️","Iza moa?|Qui est qui ?|Who is it?",qui],
 ["🚦","Avereno ny filaharana|Répète la séquence|Repeat the sequence",simon],["🎯","Tombano ny isa|Devine le nombre|Guess the number",nombre]
];
function tutoShow(fn){
  const T=TUTO[fn.name]||"";
  const card=H("div",{class:"jx-card",style:"background:#f8fafc;padding:16px;margin:10px 0;line-height:1.55;font-size:15px"},one(S(T)));
  show(hd(S("Torolàlana|Règles|How to play"),22),card,
    wide(one(S("Hanomboka|Commencer|Start")),()=>fn()),
    wide(one(W.back),()=>menu()));
}
const tutoOnce=fn=>{const k="aro_tuto_"+fn.name;let seen=false;try{seen=!!localStorage.getItem(k);if(!seen)localStorage.setItem(k,"1")}catch(e){}return seen};
const JX_COLORS=["#3b82f6","#8b5cf6","#ec4899","#f97316","#10b981","#eab308","#06b6d4","#ef4444"];
function menu(){
  ++run;
  const hero=H("div",{class:"jx-hero"},H("b",null,"🎮 ARO Jeux"),H("span",null,one(S("Lalao · Jeux · Games|Lalao · Jeux · Games|Lalao · Jeux · Games"))));
  const tiles=MENU.map(([i,n,fn],k)=>H("button",{class:"jx-tile",type:"button",on:{click:()=>{if(tutoOnce(fn))fn();else tutoShow(fn)}}},
    H("span",{class:"jx-ic",style:"background:"+JX_COLORS[k%JX_COLORS.length]+"22;color:"+JX_COLORS[k%JX_COLORS.length]},i),
    H("span",{class:"jx-nm"},one(S(n))),
    H("span",{style:"font-size:12px;opacity:.6;align-self:flex-end;padding:2px 6px",on:{click:e=>{e.stopPropagation();tutoShow(fn)}}},"ⓘ")));
  show(hero,H("div",{class:"jx-grid"},...tiles));
  atMenu=true;
}
window.aroJeux=()=>{
  if(box&&box.isConnected)box.remove();
  document.body.classList.add("jx-open");
  body=H("div",{style:"max-width:480px;margin:0 auto;white-space:pre-line"});
  box=H("div",{class:"ui-page",style:"position:fixed;inset:0;z-index:9060;overflow:auto;background:#fff;color:#0f172a;padding:16px"});
  const close=()=>{++run;box.remove();document.body.classList.remove("jx-open")};
  box.append(H("button",{class:"jx-back",type:"button",on:{click:()=>{if(atMenu)close();else menu()}}},one(W.back)),body);
  document.body.appendChild(box);menu();
};
/* ho an'ny fitsapana */
window.aroJeuxTest={banks:{mixed:mixedBank,tf:tfBank,geo:geoBank,flag:flagBank,el:elBank,image:pictureBank,assoc:assocBank,riddle:()=>RIDDLES,who:()=>WHO},
  start,legal,play,makeSudoku,sudokuCount,pick,remember,MENU,CT,EL,WD,wordList};
})();
