/* Guess the Flag: Level 10 (Impossible). Every flag in the world. */
const RAW="AL|Albania|EU,AT|Austria|EU,BE|Belgium|EU,BA|Bosnia and Herzegovina|EU,BG|Bulgaria|EU,HR|Croatia|EU,CZ|Czechia|EU,DK|Denmark|EU,EE|Estonia|EU,FI|Finland|EU,FR|France|EU,DE|Germany|EU,GR|Greece|EU,HU|Hungary|EU,IS|Iceland|EU,IE|Ireland|EU,IT|Italy|EU,LV|Latvia|EU,LT|Lithuania|EU,LU|Luxembourg|EU,MT|Malta|EU,MD|Moldova|EU,ME|Montenegro|EU,NL|Netherlands|EU,MK|North Macedonia|EU,NO|Norway|EU,PL|Poland|EU,PT|Portugal|EU,RO|Romania|EU,RS|Serbia|EU,SK|Slovakia|EU,SI|Slovenia|EU,ES|Spain|EU,SE|Sweden|EU,CH|Switzerland|EU,UA|Ukraine|EU,GB|United Kingdom|EU,BY|Belarus|EU,RU|Russia|EU,AD|Andorra|EU,MC|Monaco|EU,LI|Liechtenstein|EU,SM|San Marino|EU,VA|Vatican City|EU,XK|Kosovo|EU,CY|Cyprus|EU,CN|China|AS,JP|Japan|AS,KR|South Korea|AS,KP|North Korea|AS,IN|India|AS,ID|Indonesia|AS,TH|Thailand|AS,VN|Vietnam|AS,PH|Philippines|AS,MY|Malaysia|AS,SG|Singapore|AS,PK|Pakistan|AS,BD|Bangladesh|AS,LK|Sri Lanka|AS,NP|Nepal|AS,MN|Mongolia|AS,KZ|Kazakhstan|AS,UZ|Uzbekistan|AS,IR|Iran|AS,IQ|Iraq|AS,IL|Israel|AS,JO|Jordan|AS,LB|Lebanon|AS,SA|Saudi Arabia|AS,AE|United Arab Emirates|AS,QA|Qatar|AS,TR|Türkiye|AS,AM|Armenia|AS,GE|Georgia|AS,AF|Afghanistan|AS,BT|Bhutan|AS,KG|Kyrgyzstan|AS,TJ|Tajikistan|AS,TM|Turkmenistan|AS,LA|Laos|AS,KH|Cambodia|AS,MM|Myanmar|AS,YE|Yemen|AS,OM|Oman|AS,KW|Kuwait|AS,BH|Bahrain|AS,SY|Syria|AS,AZ|Azerbaijan|AS,MV|Maldives|AS,BN|Brunei|AS,TL|Timor-Leste|AS,EG|Egypt|AF,MA|Morocco|AF,DZ|Algeria|AF,TN|Tunisia|AF,LY|Libya|AF,NG|Nigeria|AF,GH|Ghana|AF,SN|Senegal|AF,CI|Côte d’Ivoire|AF,CM|Cameroon|AF,ET|Ethiopia|AF,KE|Kenya|AF,TZ|Tanzania|AF,UG|Uganda|AF,RW|Rwanda|AF,ZA|South Africa|AF,ZW|Zimbabwe|AF,ZM|Zambia|AF,AO|Angola|AF,MZ|Mozambique|AF,MG|Madagascar|AF,NA|Namibia|AF,BW|Botswana|AF,SD|Sudan|AF,CD|DR Congo|AF,ER|Eritrea|AF,SO|Somalia|AF,TD|Chad|AF,NE|Niger|AF,ML|Mali|AF,BF|Burkina Faso|AF,MR|Mauritania|AF,GA|Gabon|AF,MW|Malawi|AF,BJ|Benin|AF,TG|Togo|AF,SL|Sierra Leone|AF,LR|Liberia|AF,GM|Gambia|AF,GN|Guinea|AF,BI|Burundi|AF,SS|South Sudan|AF,LS|Lesotho|AF,SZ|Eswatini|AF,MU|Mauritius|AF,SC|Seychelles|AF,CV|Cape Verde|AF,KM|Comoros|AF,DJ|Djibouti|AF,GQ|Equatorial Guinea|AF,CF|Central African Republic|AF,CG|Republic of the Congo|AF,US|United States|NA,CA|Canada|NA,MX|Mexico|NA,CU|Cuba|NA,JM|Jamaica|NA,HT|Haiti|NA,DO|Dominican Republic|NA,CR|Costa Rica|NA,PA|Panama|NA,GT|Guatemala|NA,HN|Honduras|NA,NI|Nicaragua|NA,BS|Bahamas|NA,SV|El Salvador|NA,BZ|Belize|NA,TT|Trinidad and Tobago|NA,BB|Barbados|NA,BR|Brazil|SA,AR|Argentina|SA,CL|Chile|SA,CO|Colombia|SA,PE|Peru|SA,VE|Venezuela|SA,EC|Ecuador|SA,BO|Bolivia|SA,PY|Paraguay|SA,UY|Uruguay|SA,GY|Guyana|SA,SR|Suriname|SA,AU|Australia|OC,NZ|New Zealand|OC,FJ|Fiji|OC,PG|Papua New Guinea|OC,WS|Samoa|OC,TO|Tonga|OC,VU|Vanuatu|OC,SB|Solomon Islands|OC,KI|Kiribati|OC,NR|Nauru|OC,TV|Tuvalu|OC,PW|Palau|OC,FM|Micronesia|OC,MH|Marshall Islands|OC,PS|Palestine|AS,TW|Taiwan|AS,GW|Guinea-Bissau|AF,ST|São Tomé and Príncipe|AF,AG|Antigua and Barbuda|NA,DM|Dominica|NA,GD|Grenada|NA,KN|Saint Kitts and Nevis|NA,LC|Saint Lucia|NA,VC|Saint Vincent and the Grenadines|NA,HK|Hong Kong|AS,MO|Macao|AS,EH|Western Sahara|AF,SH|Saint Helena|AF,PR|Puerto Rico|NA,GL|Greenland|NA,BM|Bermuda|NA,KY|Cayman Islands|NA,VG|British Virgin Islands|NA,VI|U.S. Virgin Islands|NA,AI|Anguilla|NA,MS|Montserrat|NA,TC|Turks and Caicos Islands|NA,AW|Aruba|NA,CW|Curaçao|NA,SX|Sint Maarten|NA,FK|Falkland Islands|SA,FO|Faroe Islands|EU,GI|Gibraltar|EU,IM|Isle of Man|EU,JE|Jersey|EU,GG|Guernsey|EU,AX|Åland Islands|EU,GU|Guam|OC,AS|American Samoa|OC,MP|Northern Mariana Islands|OC,NC|New Caledonia|OC,PF|French Polynesia|OC,CK|Cook Islands|OC,NU|Niue|OC,TK|Tokelau|OC,ENG|England|EU,SCT|Scotland|EU,WLS|Wales|EU,AQ|Antarctica|OC,TF|French Southern Territories|OC,GS|South Georgia and the South Sandwich Islands|SA,IO|British Indian Ocean Territory|AS,CC|Cocos (Keeling) Islands|OC,CX|Christmas Island|OC,NF|Norfolk Island|OC,PN|Pitcairn Islands|OC,AC|Ascension Island|AF,TA|Tristan da Cunha|AF";

/* ---------- Data ---------- */
const REG={EU:"Europe",AS:"Asia",AF:"Africa",NA:"North America",SA:"South America",OC:"Oceania & Antarctica"};
const REGE={EU:"🏰",AS:"🏯",AF:"🦁",NA:"🗽",SA:"🌴",OC:"🦘"};
const HUE={world:12,countries:215,terr:170,EU:230,AS:340,AF:32,NA:150,SA:95,OC:190};
const TERR=new Set("HK MO EH SH PR GL BM KY VG VI AI MS TC AW CW SX FK FO GI IM JE GG AX GU AS MP NC PF CK NU TK ENG SCT WLS AQ TF GS IO CC CX NF PN AC TA".split(" "));
const SPECIAL={ENG:"gbeng",SCT:"gbsct",WLS:"gbwls"};
const flagOf=c=>SPECIAL[c]?String.fromCodePoint(0x1F3F4,...[...SPECIAL[c]].map(x=>0xE0000+x.charCodeAt(0)),0xE007F):String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0)));
const ALL=RAW.split(",").map(s=>{const[c,n,r]=s.split("|");return{c,n,r,f:flagOf(c),t:TERR.has(c)}});
const ALIAS={us:"US",usa:"US",america:"US",unitedstatesofamerica:"US",uk:"GB",britain:"GB",greatbritain:"GB",uae:"AE",emirates:"AE",holland:"NL",turkey:"TR",czechrepublic:"CZ",ivorycoast:"CI",cotedivoire:"CI",drc:"CD",democraticrepublicofthecongo:"CD",congo:"CG",burma:"MM",swaziland:"SZ",easttimor:"TL",macedonia:"MK",vatican:"VA",capeverde:"CV",bosnia:"BA",southkorea:"KR",korea:"KR",falklands:"FK",bvi:"VG",usvi:"VI",stlucia:"LC",stvincent:"VC",stkitts:"KN",saotome:"ST",antigua:"AG",trinidad:"TT",macau:"MO",northernmarianas:"MP",polynesia:"PF",caledonia:"NC",sthelena:"SH",aland:"AX",ascension:"AC",tristan:"TA",southgeorgia:"GS",cocos:"CC",christmas:"CX",norfolk:"NF",pitcairn:"PN",thebahamas:"BS",thegambia:"GM",belarus:"BY",czech:"CZ",bih:"BA"};

const SCOPES=[
 {k:"world",e:"🌍",n:"Whole world",f:()=>true},
 {k:"countries",e:"🏛️",n:"All countries",f:x=>!x.t},
 {k:"terr",e:"🏝️",n:"Territories",f:x=>x.t},
 ...Object.keys(REG).map(r=>({k:r,e:REGE[r],n:REG[r],f:x=>x.r===r}))
];
const MODES={
 classic:["🎯","Classic","10 flags","Ten flags: get as many right as you can."],
 endless:["♾️","Endless","3 lives","Keep going until you run out of lives."],
 timed:["⏱️","Time attack","60 seconds","As many correct answers as you can in one minute."],
 marathon:["🏁","Marathon","every flag","Every flag in the region exactly once."]
};
const TIME=12;

/* ---------- Helpers ---------- */
const $=id=>document.getElementById(id);
const REDUCE=matchMedia("(prefers-reduced-motion: reduce)").matches;
let cfg={scope:"world",mode:"classic"},best={};
try{best=JSON.parse(localStorage.getItem("gtf-v2")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("gtf-v2",JSON.stringify(best))}catch(e){}};
const bk=()=>cfg.scope+":"+cfg.mode;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const show=id=>{window.scrollTo({top:0,behavior:"instant"});["home","game","end"].forEach(x=>{const e=$(x);e.classList.toggle("hidden",x!==id);if(x===id){e.style.animation="none";void e.offsetWidth;e.style.animation=""}})};
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]==b[j-1]?0:1));p=t}}return d[b.length]};
const scopeOf=k=>SCOPES.find(s=>s.k===k);
const poolOf=()=>ALL.filter(scopeOf(cfg.scope).f);
const bump=el=>{el.classList.remove("bump");void el.offsetWidth;el.classList.add("bump")};
function countTo(el,n,ms=900){if(REDUCE||n===0){el.textContent=n;return}const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-p,3);el.textContent=Math.round(n*e);if(p<1)requestAnimationFrame(f)})(t0)}

/* ---------- Effects ---------- */
const cv=$("fx"),cx=cv.getContext("2d");let P=[],raf=0;
const fit=()=>{cv.width=innerWidth;cv.height=innerHeight};fit();addEventListener("resize",fit);
function burst(x,y,n=40,v=9){
 if(REDUCE)return;
 for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*v*1.6,vy:-Math.random()*v-3,w:5+Math.random()*6,h:3+Math.random()*4,a:Math.random()*6,va:(Math.random()-.5)*.4,c:`hsl(${Math.random()*360} 85% 60%)`,l:1});
 if(!raf)raf=requestAnimationFrame(loop);
}
function loop(){
 cx.clearRect(0,0,cv.width,cv.height);
 P=P.filter(p=>p.l>0&&p.y<cv.height+20);
 for(const p of P){p.vy+=.28;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.a+=p.va;p.l-=.009;
  cx.save();cx.globalAlpha=Math.max(0,p.l);cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore()}
 raf=P.length?requestAnimationFrame(loop):0;
}
function ambience(){
 const pick=()=>ALL[Math.random()*ALL.length|0].f;
 const mo=$("mosaic");
 mo.innerHTML=Array.from({length:9},()=>`<span class="emoji">${pick()}</span>`).join("");
 if(!REDUCE)setInterval(()=>{if(document.hidden||$("home").classList.contains("hidden"))return;
  const t=mo.children[Math.random()*9|0];t.classList.add("swap");setTimeout(()=>{t.textContent=pick();t.classList.remove("swap")},350)},1800);
 const row=()=>{const r=shuf(ALL).slice(0,36).map(x=>`<span class="emoji">${x.f}</span>`).join("");return r+r};
 $("m1").innerHTML=row();$("m2").innerHTML=row();
 $("yr").textContent=new Date().getFullYear();
}

/* ---------- Home ---------- */
const card=(s,i)=>`<button class="sc" data-s="${s.k}" style="--i:${i}"><span class="emoji ic">${s.e}</span><b>${s.n}</b><small>${ALL.filter(s.f).length} flags</small></button>`;
function buildHome(){
 $("scopes").innerHTML=SCOPES.slice(0,3).map(card).join("");
 $("conts").innerHTML=SCOPES.slice(3).map((s,i)=>card(s,i+3)).join("");
 $("modes").innerHTML=Object.entries(MODES).map(([k,m],i)=>`<button class="sg" data-m="${k}" style="--i:${i+9}"><span class="emoji ic">${m[0]}</span><b>${m[1]}</b><small>${m[2]}</small></button>`).join("");
 countTo($("s1"),ALL.length);countTo($("s2"),ALL.filter(x=>!x.t).length);countTo($("s3"),6);
 sync();
}
function sync(){
 document.querySelectorAll(".sc").forEach(b=>b.classList.toggle("on",b.dataset.s===cfg.scope));
 document.querySelectorAll(".sg").forEach(b=>b.classList.toggle("on",b.dataset.m===cfg.mode));
 const s=scopeOf(cfg.scope),n=poolOf().length,m=MODES[cfg.mode];
 document.documentElement.style.setProperty("--lc",`hsl(${HUE[s.k]} 78% 52%)`);
 const per=cfg.mode==="timed"?"60 s total":TIME+" s per flag";
 const cnt=cfg.mode==="classic"?Math.min(10,n):cfg.mode==="marathon"?n:null;
 $("info").innerHTML=`<b><span class="emoji">${s.e}</span> ${s.n} <span class="dot">·</span> <span>${m[1]}</span></b><p>${m[3]}</p><div class="specs"><span>🌍 ${n} flags in the pool</span>${cnt?`<span>${cnt} questions</span>`:""}<span>${per}</span><span>Type the answer</span></div>`;
 const b=best[bk()];$("best").textContent=b?`Your record (${s.n} · ${m[1]}): ${b}`:"No score yet. Set the first one!";
}
$("scopes").onclick=$("conts").onclick=e=>{const b=e.target.closest("[data-s]");if(b){cfg.scope=b.dataset.s;sync()}};
$("modes").onclick=e=>{const b=e.target.closest("[data-m]");if(b){cfg.mode=b.dataset.m;sync()}};

/* ---------- Game ---------- */
let S,gT,qT,lock;
function start(){
 const p=poolOf(),m=cfg.mode;
 S={pool:p,q:shuf(p),round:0,score:0,streak:0,max:0,right:0,total:0,lives:3,time:60,miss:[],ans:null,
    limit:m==="classic"?Math.min(10,p.length):m==="marathon"?p.length:0};
 show("game");clearInterval(gT);
 if(m==="timed")gT=setInterval(()=>{S.time--;hud();if(S.time<=0)finish()},1000);
 next();
}
function hud(){
 const s=scopeOf(cfg.scope),m=cfg.mode;
 $("h0").innerHTML=`<span class="emoji">${s.e}</span> ${s.n}`;
 $("h1").textContent=S.limit?`${Math.min(S.round,S.limit)}/${S.limit}`:m==="endless"?("❤️".repeat(S.lives)||"💀"):`⏱ ${S.time}s`;
 $("h2").textContent=`${S.score} pts`;$("h3").textContent=`🔥 ${S.streak}`;
 if(m==="timed")$("qbar").style.width=S.time/60*100+"%";
}
function next(){
 if(!S.limit&&S.q.length<5)S.q=S.q.concat(shuf(S.pool));
 S.ans=S.q.shift();S.round++;lock=false;
 const el=$("flag");el.textContent=S.ans.f;el.style.animation="none";void el.offsetWidth;el.style.animation="";
 $("stage").className="stage";
 $("inp").value="";$("inp").disabled=false;$("inp").focus();
 $("msg").textContent="";$("msg").className="msg";
 hud();clearInterval(qT);
 const q=$("qbar");q.style.background="";
 if(cfg.mode!=="timed"){
  q.style.width="100%";const T=TIME*1000,t0=Date.now();
  qT=setInterval(()=>{const f=Math.max(0,1-(Date.now()-t0)/T);q.style.width=f*100+"%";if(f<.3)q.style.background="var(--bad)";if(f<=0)resolve(false,true)},80);
 }
}
function resolve(ok,late){
 if(lock)return;lock=true;clearInterval(qT);
 const a=S.ans,st=$("stage");S.total++;$("inp").disabled=true;
 void st.offsetWidth;
 if(ok){S.right++;S.streak++;S.max=Math.max(S.max,S.streak);
  const tb=cfg.mode==="timed"?0:Math.round((parseFloat($("qbar").style.width)||0)/2);
  const g=100+Math.min(S.streak-1,10)*10+tb;S.score+=g;
  $("msg").textContent=`Correct! It’s ${a.n}. +${g}`;$("msg").className="msg ok";
  st.classList.add("win");const r=$("flag").getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,S.streak>=5?60:28);
  bump($("h2"));bump($("h3"));
 }else{S.streak=0;S.miss.push(a);if(cfg.mode==="endless")S.lives--;
  $("msg").textContent=(late?"Time’s up. ":"")+`It was ${a.n}`;$("msg").className="msg bad";st.classList.add("lose");}
 hud();
 setTimeout(()=>{
  if(cfg.mode==="timed"&&S.time<=0)return;
  if((S.limit&&S.total>=S.limit)||(cfg.mode==="endless"&&S.lives<=0))finish();else next();
 },ok?900:1700);
}
$("typ").onsubmit=e=>{e.preventDefault();if(lock)return;const g=norm($("inp").value);if(!g)return;
 const a=S.ans,ns=[norm(a.n)];
 resolve(ns.includes(g)||ALIAS[g]===a.c||ns.some(n=>n.length>5&&lev(g,n)<=1),false)};
$("skip").onclick=()=>resolve(false,false);
const quit=()=>{clearInterval(gT);clearInterval(qT);lock=true;show("home")};
$("quit").onclick=quit;
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("game").classList.contains("hidden"))quit()});

/* ---------- Results ---------- */
function finish(){
 clearInterval(gT);clearInterval(qT);lock=true;
 const isB=S.score>(best[bk()]||0);if(isB){best[bk()]=S.score;save()}
 const acc=S.total?Math.round(S.right/S.total*100):0,s=scopeOf(cfg.scope);
 const rk=acc>=90?"Flag master 🏆":acc>=70?"Sharp eye 🎯":acc>=50?"On the right track 🧭":acc>=25?"Keep exploring 🗺️":"Beginner’s luck 🌱";
 $("eT").textContent=`${s.n} · ${MODES[cfg.mode][1]}`;
 $("eR").textContent=rk;
 $("eN").textContent=isB&&S.score>0?"🎉 New personal best!":`Personal best: ${best[bk()]||0}`;
 $("eG").innerHTML=`<div><b>${acc}%</b><small>Accuracy</small></div><div><b>${S.right}/${S.total}</b><small>Correct</small></div><div><b>${S.max}</b><small>Best streak</small></div>`;
 const u=[...new Set(S.miss)];$("mw").classList.toggle("hidden",!u.length);
 $("miss").innerHTML=u.map((m,i)=>`<span style="--i:${Math.min(i,20)}"><span class="emoji">${m.f}</span> ${m.n}</span>`).join("");
 show("end");countTo($("eS"),S.score,1100);
 if((isB&&S.score>0)||acc>=70){const w=innerWidth;[.2,.5,.8].forEach((f,i)=>setTimeout(()=>burst(w*f,innerHeight*.35,50,12),i*180))}
}
$("start").onclick=start;$("again").onclick=start;
$("menu").onclick=()=>{sync();show("home")};
document.addEventListener("click",e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 e.preventDefault();const id=a.getAttribute("href").slice(1);
 const go=()=>{id==="top"?scrollTo({top:0,behavior:"smooth"}):document.getElementById(id)?.scrollIntoView({behavior:REDUCE?"auto":"smooth"})};
 if($("home").classList.contains("hidden")){clearInterval(gT);clearInterval(qT);lock=true;show("home");setTimeout(go,60)}else go();
});
$("theme").onclick=()=>{const r=document.documentElement;r.dataset.theme=getComputedStyle(r).getPropertyValue("--bg").trim()==="#0b0d14"?"light":"dark";try{localStorage.setItem("gtf-theme",r.dataset.theme)}catch(e){}};
try{const t=localStorage.getItem("gtf-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}
ambience();buildHome();
