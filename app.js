/* Guess the Flag: Level 10 (Impossible). Every flag in the world. */
const RAW="AL|Albania|EU,AT|Austria|EU,BE|Belgium|EU,BA|Bosnia and Herzegovina|EU,BG|Bulgaria|EU,HR|Croatia|EU,CZ|Czechia|EU,DK|Denmark|EU,EE|Estonia|EU,FI|Finland|EU,FR|France|EU,DE|Germany|EU,GR|Greece|EU,HU|Hungary|EU,IS|Iceland|EU,IE|Ireland|EU,IT|Italy|EU,LV|Latvia|EU,LT|Lithuania|EU,LU|Luxembourg|EU,MT|Malta|EU,MD|Moldova|EU,ME|Montenegro|EU,NL|Netherlands|EU,MK|North Macedonia|EU,NO|Norway|EU,PL|Poland|EU,PT|Portugal|EU,RO|Romania|EU,RS|Serbia|EU,SK|Slovakia|EU,SI|Slovenia|EU,ES|Spain|EU,SE|Sweden|EU,CH|Switzerland|EU,UA|Ukraine|EU,GB|United Kingdom|EU,BY|Belarus|EU,RU|Russia|EU,AD|Andorra|EU,MC|Monaco|EU,LI|Liechtenstein|EU,SM|San Marino|EU,VA|Vatican City|EU,XK|Kosovo|EU,CY|Cyprus|EU,CN|China|AS,JP|Japan|AS,KR|South Korea|AS,KP|North Korea|AS,IN|India|AS,ID|Indonesia|AS,TH|Thailand|AS,VN|Vietnam|AS,PH|Philippines|AS,MY|Malaysia|AS,SG|Singapore|AS,PK|Pakistan|AS,BD|Bangladesh|AS,LK|Sri Lanka|AS,NP|Nepal|AS,MN|Mongolia|AS,KZ|Kazakhstan|AS,UZ|Uzbekistan|AS,IR|Iran|AS,IQ|Iraq|AS,IL|Israel|AS,JO|Jordan|AS,LB|Lebanon|AS,SA|Saudi Arabia|AS,AE|United Arab Emirates|AS,QA|Qatar|AS,TR|Türkiye|AS,AM|Armenia|AS,GE|Georgia|AS,AF|Afghanistan|AS,BT|Bhutan|AS,KG|Kyrgyzstan|AS,TJ|Tajikistan|AS,TM|Turkmenistan|AS,LA|Laos|AS,KH|Cambodia|AS,MM|Myanmar|AS,YE|Yemen|AS,OM|Oman|AS,KW|Kuwait|AS,BH|Bahrain|AS,SY|Syria|AS,AZ|Azerbaijan|AS,MV|Maldives|AS,BN|Brunei|AS,TL|Timor-Leste|AS,EG|Egypt|AF,MA|Morocco|AF,DZ|Algeria|AF,TN|Tunisia|AF,LY|Libya|AF,NG|Nigeria|AF,GH|Ghana|AF,SN|Senegal|AF,CI|Côte d’Ivoire|AF,CM|Cameroon|AF,ET|Ethiopia|AF,KE|Kenya|AF,TZ|Tanzania|AF,UG|Uganda|AF,RW|Rwanda|AF,ZA|South Africa|AF,ZW|Zimbabwe|AF,ZM|Zambia|AF,AO|Angola|AF,MZ|Mozambique|AF,MG|Madagascar|AF,NA|Namibia|AF,BW|Botswana|AF,SD|Sudan|AF,CD|DR Congo|AF,ER|Eritrea|AF,SO|Somalia|AF,TD|Chad|AF,NE|Niger|AF,ML|Mali|AF,BF|Burkina Faso|AF,MR|Mauritania|AF,GA|Gabon|AF,MW|Malawi|AF,BJ|Benin|AF,TG|Togo|AF,SL|Sierra Leone|AF,LR|Liberia|AF,GM|Gambia|AF,GN|Guinea|AF,BI|Burundi|AF,SS|South Sudan|AF,LS|Lesotho|AF,SZ|Eswatini|AF,MU|Mauritius|AF,SC|Seychelles|AF,CV|Cape Verde|AF,KM|Comoros|AF,DJ|Djibouti|AF,GQ|Equatorial Guinea|AF,CF|Central African Republic|AF,CG|Republic of the Congo|AF,US|United States|NA,CA|Canada|NA,MX|Mexico|NA,CU|Cuba|NA,JM|Jamaica|NA,HT|Haiti|NA,DO|Dominican Republic|NA,CR|Costa Rica|NA,PA|Panama|NA,GT|Guatemala|NA,HN|Honduras|NA,NI|Nicaragua|NA,BS|Bahamas|NA,SV|El Salvador|NA,BZ|Belize|NA,TT|Trinidad and Tobago|NA,BB|Barbados|NA,BR|Brazil|SA,AR|Argentina|SA,CL|Chile|SA,CO|Colombia|SA,PE|Peru|SA,VE|Venezuela|SA,EC|Ecuador|SA,BO|Bolivia|SA,PY|Paraguay|SA,UY|Uruguay|SA,GY|Guyana|SA,SR|Suriname|SA,AU|Australia|OC,NZ|New Zealand|OC,FJ|Fiji|OC,PG|Papua New Guinea|OC,WS|Samoa|OC,TO|Tonga|OC,VU|Vanuatu|OC,SB|Solomon Islands|OC,KI|Kiribati|OC,NR|Nauru|OC,TV|Tuvalu|OC,PW|Palau|OC,FM|Micronesia|OC,MH|Marshall Islands|OC,PS|Palestine|AS,TW|Taiwan|AS,GW|Guinea-Bissau|AF,ST|São Tomé and Príncipe|AF,AG|Antigua and Barbuda|NA,DM|Dominica|NA,GD|Grenada|NA,KN|Saint Kitts and Nevis|NA,LC|Saint Lucia|NA,VC|Saint Vincent and the Grenadines|NA,HK|Hong Kong|AS,MO|Macao|AS,EH|Western Sahara|AF,SH|Saint Helena|AF,PR|Puerto Rico|NA,GL|Greenland|NA,BM|Bermuda|NA,KY|Cayman Islands|NA,VG|British Virgin Islands|NA,VI|U.S. Virgin Islands|NA,AI|Anguilla|NA,MS|Montserrat|NA,TC|Turks and Caicos Islands|NA,AW|Aruba|NA,CW|Curaçao|NA,SX|Sint Maarten|NA,FK|Falkland Islands|SA,FO|Faroe Islands|EU,GI|Gibraltar|EU,IM|Isle of Man|EU,JE|Jersey|EU,GG|Guernsey|EU,AX|Åland Islands|EU,GU|Guam|OC,AS|American Samoa|OC,MP|Northern Mariana Islands|OC,NC|New Caledonia|OC,PF|French Polynesia|OC,CK|Cook Islands|OC,NU|Niue|OC,TK|Tokelau|OC,ENG|England|EU,SCT|Scotland|EU,WLS|Wales|EU,AQ|Antarctica|OC,TF|French Southern Territories|OC,GS|South Georgia and the South Sandwich Islands|SA,IO|British Indian Ocean Territory|AS,CC|Cocos (Keeling) Islands|OC,CX|Christmas Island|OC,NF|Norfolk Island|OC,PN|Pitcairn Islands|OC,AC|Ascension Island|AF,TA|Tristan da Cunha|AF";

const REG={EU:"Europe",AS:"Asia",AF:"Africa",NA:"North America",SA:"South America",OC:"Oceania & Antarctica"};
const SPECIAL={ENG:"gbeng",SCT:"gbsct",WLS:"gbwls"};
const flagOf=c=>SPECIAL[c]?String.fromCodePoint(0x1F3F4,...[...SPECIAL[c]].map(x=>0xE0000+x.charCodeAt(0)),0xE007F):String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0)));
const ALL=RAW.split(",").map(s=>{const[c,n,r]=s.split("|");return{c,n,r,f:flagOf(c)}});
const ALIAS={usa:"US",america:"US",unitedstatesofamerica:"US",uk:"GB",britain:"GB",greatbritain:"GB",uae:"AE",emirates:"AE",holland:"NL",turkey:"TR",czechrepublic:"CZ",ivorycoast:"CI",drc:"CD",congo:"CG",burma:"MM",swaziland:"SZ",easttimor:"TL",macedonia:"MK",vatican:"VA",capeverde:"CV",bosnia:"BA",southkorea:"KR",korea:"KR",falklands:"FK",bvi:"VG",usvi:"VI",stlucia:"LC",stvincent:"VC",stkitts:"KN",saotome:"ST",antigua:"AG",trinidad:"TT",macau:"MO",northernmarianas:"MP",polynesia:"PF",caledonia:"NC",stpierre:"PM",sthelena:"SH",aland:"AX",ascension:"AC",tristan:"TA",southgeorgia:"GS",cocos:"CC",christmas:"CX",norfolk:"NF",pitcairn:"PN",bih:"BA"};
const MODES={classic:["🎯","Classic","10 flags"],endless:["♾️","Endless","3 lives"],timed:["⏱️","Time attack","60 seconds"]};
const TIME=12,MULT=3;
const $=id=>document.getElementById(id);
let cfg={mode:"classic",regs:new Set(Object.keys(REG))},best={};
try{best=JSON.parse(localStorage.getItem("gtf-l10")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("gtf-l10",JSON.stringify(best))}catch(e){}};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const show=id=>["home","game","end"].forEach(x=>$(x).classList.toggle("hidden",x!==id));
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]==b[j-1]?0:1));p=t}}return d[b.length]};
const poolFor=regs=>{const p=ALL.filter(x=>regs.has(x.r));return p.length<12?ALL:p};

/* ---------- Home ---------- */
function home(){
 $("info").innerHTML=`<b>Level 10 · <span>Impossible</span></b><p>Type the country name from memory. No choices, no hints, no blur.</p><div class="specs"><span>🌍 ${poolFor(cfg.regs).length} flags</span><span>Type the answer</span><span>${cfg.mode==="timed"?"60s total":TIME+"s per flag"}</span><span>×${MULT} score</span></div>`;
 $("modes").innerHTML=Object.entries(MODES).map(([k,m])=>`<button class="sg ${cfg.mode===k?"on":""}" data-m="${k}"><span class="emoji" style="font-size:22px">${m[0]}</span><b>${m[1]}</b><small>${m[2]}</small></button>`).join("");
 $("regs").innerHTML=Object.entries(REG).map(([k,v])=>`<button class="chip ${cfg.regs.has(k)?"on":""}" data-r="${k}">${v}</button>`).join("");
 const b=best[cfg.mode];$("best").textContent=b?`Your best (${MODES[cfg.mode][1]}): ${b}`:"No score yet. Be the first!";
}
$("modes").onclick=e=>{const b=e.target.closest("[data-m]");if(b){cfg.mode=b.dataset.m;home()}};
$("regs").onclick=e=>{const b=e.target.closest("[data-r]");if(!b)return;const r=b.dataset.r;cfg.regs.has(r)?cfg.regs.size>1&&cfg.regs.delete(r):cfg.regs.add(r);home()};

/* ---------- Game ---------- */
let S,gT,qT,lock;
function start(){
 const pool=poolFor(cfg.regs);
 S={pool,q:shuf(pool),round:0,score:0,streak:0,max:0,right:0,total:0,lives:3,time:60,miss:[],ans:null};
 show("game");clearInterval(gT);
 if(cfg.mode==="timed")gT=setInterval(()=>{S.time--;hud();if(S.time<=0)finish()},1000);
 next();
}
function hud(){
 $("h0").textContent="Level 10 · Impossible";
 $("h1").textContent=cfg.mode==="classic"?`${Math.min(S.round,10)}/10`:cfg.mode==="endless"?("❤️".repeat(S.lives)||"💀"):`⏱ ${S.time}s`;
 $("h2").textContent=`${S.score} pts`;$("h3").textContent=`🔥 ${S.streak}`;
 if(cfg.mode==="timed")$("qbar").style.width=S.time/60*100+"%";
}
function next(){
 if(S.q.length<5)S.q=S.q.concat(shuf(S.pool));
 S.ans=S.q.shift();S.round++;lock=false;
 const el=$("flag");el.textContent=S.ans.f;el.style.animation="none";void el.offsetWidth;el.style.animation="";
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
 const a=S.ans;S.total++;$("inp").disabled=true;
 if(ok){S.right++;S.streak++;S.max=Math.max(S.max,S.streak);
  const tb=cfg.mode==="timed"?0:Math.round((parseFloat($("qbar").style.width)||0)/2);
  const g=Math.round((100+Math.min(S.streak-1,10)*10+tb)*MULT);S.score+=g;
  $("msg").textContent=`Correct! It’s ${a.n}. +${g}`;$("msg").className="msg ok";
 }else{S.streak=0;S.miss.push(a);if(cfg.mode==="endless")S.lives--;
  $("msg").textContent=(late?"Time’s up. ":"")+`It’s ${a.n}`;$("msg").className="msg bad";}
 hud();
 setTimeout(()=>{
  if(cfg.mode==="timed"&&S.time<=0)return;
  if((cfg.mode==="classic"&&S.round>=10)||(cfg.mode==="endless"&&S.lives<=0))finish();else next();
 },ok?900:1700);
}
$("typ").onsubmit=e=>{e.preventDefault();if(lock)return;const g=norm($("inp").value);if(!g)return;
 const a=S.ans,n=norm(a.n);resolve(g===n||ALIAS[g]===a.c||(n.length>5&&lev(g,n)<=1),false)};
$("skip").onclick=()=>resolve(false,false);

/* ---------- Results ---------- */
function finish(){
 clearInterval(gT);clearInterval(qT);lock=true;
 const isB=S.score>(best[cfg.mode]||0);if(isB){best[cfg.mode]=S.score;save()}
 const acc=S.total?Math.round(S.right/S.total*100):0;
 const rk=acc>=90?"Flag master 🏆":acc>=70?"Sharp eye 🎯":acc>=50?"Getting there 🧭":acc>=25?"Keep exploring 🗺️":"Beginner’s luck 🌱";
 $("eT").textContent=`Level 10 · Impossible · ${MODES[cfg.mode][1]}`;
 $("eS").textContent=S.score;$("eR").textContent=rk;
 $("eN").textContent=isB&&S.score>0?"🎉 New personal best!":`Personal best: ${best[cfg.mode]||0}`;
 $("eG").innerHTML=`<div><b>${acc}%</b><small>Accuracy</small></div><div><b>${S.right}/${S.total}</b><small>Correct</small></div><div><b>${S.max}</b><small>Best streak</small></div>`;
 const u=[...new Set(S.miss)];$("mw").classList.toggle("hidden",!u.length);
 $("miss").innerHTML=u.map(m=>`<span><span class="emoji">${m.f}</span> ${m.n}</span>`).join("");
 show("end");
}
$("start").onclick=start;$("again").onclick=start;
$("menu").onclick=()=>{home();show("home")};
$("theme").onclick=()=>{const r=document.documentElement;r.dataset.theme=getComputedStyle(r).getPropertyValue("--bg").trim()==="#0b0d14"?"light":"dark"};
home();
