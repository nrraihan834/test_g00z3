const $=s=>document.querySelector(s);
document.querySelectorAll(".lg").forEach(i=>i.src=LOGO);
const SEC=[["home","Home"],["collection","Collection"],["roadmap","Roadmap"],["about","About"],["community","Community"],["mint","Mint"]];
const LC="lk text-sm font-medium text-slate-700 hover:text-slate-950 py-1 transition-colors";
$("#dn").innerHTML=SEC.map(s=>`<a href="#${s[0]}" class="${LC}">${s[1]}</a>`).join("");
$("#mnl").innerHTML=SEC.map(s=>`<a href="#${s[0]}" class="px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-medium">${s[1]}</a>`).join("");
$("#bg").onclick=()=>{const o=$("#mn").classList.toggle("hidden");$("#bg").setAttribute("aria-expanded",!o)};
$("#mnl").onclick=()=>$("#mn").classList.add("hidden");
const goC=()=>$("#collection").scrollIntoView({behavior:"smooth"});
$("#exp").onclick=goC;$("#rc").onclick=goC;$("#rc").onkeydown=e=>{if(e.key=="Enter")goC()};
$("#av").innerHTML=[13,10,19].map(i=>`<img src="${IMGS[i]}" alt="${C[i][0]}" class="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-white ring-1 ring-slate-200">`).join("");
$("#rev").textContent=C.length;
function toast(m){const t=$("#toast");t.textContent=m;t.classList.remove("translate-y-32");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.add("translate-y-32"),2600)}
/* hero: two synced layers, same trick as the reference (art behind the text and a masked copy in front) */
const IB="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl transition-opacity duration-1000 ",IF="absolute inset-0 w-full h-full object-contain object-top sm:object-center transition-opacity duration-1000 ";
[["bgL",IB],["fgL",IF]].forEach(([id,c])=>$("#"+id).innerHTML=HERO.map((h,i)=>`<img src="${h}" alt="" class="${c}${i?"opacity-0":"opacity-100"}">`).join(""));
let hi=0;
function hero(i){hi=(i+HERO.length)%HERO.length;["bgL","fgL"].forEach(id=>[...$("#"+id).children].forEach((im,k)=>{im.classList.toggle("opacity-100",k==hi);im.classList.toggle("opacity-0",k!=hi)}));const c=C[HX[hi]];$("#hc").textContent="Meet "+c[0]}
hero(0);
$("#hc").onclick=()=>openP(HX[hi]);
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)setInterval(()=>hero(hi+1),4500);
/* dialogs */
const mo=$("#mo"),mb=$("#mb");let last=null,cur=0;
const XB=`<button class="x absolute top-5 right-5 p-2 w-10 h-10 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 text-xl leading-none" aria-label="Close">×</button>`;
const BK="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all";
function show(html,w){last=document.activeElement;mb.className="relative w-full "+w+" bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 z-10 my-auto";mb.innerHTML=XB+html;mo.classList.remove("hidden");mo.classList.add("flex");document.body.style.overflow="hidden";mb.querySelector(".x").focus()}
function closeM(){mo.classList.add("hidden");mo.classList.remove("flex");document.body.style.overflow="";last&&last.focus()}
function openM(k){
if(k=="wl")return wlOpen();
show(`<h3 class="text-2xl font-bold pr-8">A universe, not just a collection</h3><p class="text-sm text-slate-600 mt-1">g00z is a world of slime-mutant characters who each carry a story.</p><div class="grid sm:grid-cols-2 gap-3 my-5">${[["Characters","3,500 creatures, no two alike."],["Personality","Every one has a name, traits, and a secret."],["Mystery","Hidden stories link the characters together."],["Robinhood Chain","The collection is built for this chain."]].map(a=>`<div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-100"><h4 class="text-sm font-semibold">${a[0]}</h4><p class="text-xs text-slate-500 mt-0.5">${a[1]}</p></div>`).join("")}</div><button data-c="go" class="${BK}">Explore the collection</button>`,"max-w-lg")}
function openP(i){cur=(i+C.length)%C.length;const c=C[cur];
show(`<div class="grid md:grid-cols-2 gap-6 items-start"><img src="${IMGS[cur]}" alt="${c[0]}, ${c[1]}" class="w-full aspect-square object-cover rounded-2xl"><div><h3 class="text-3xl sm:text-4xl font-bold tracking-tight pr-8">${c[0]}</h3><p class="text-violet-600 font-semibold mb-4">${c[1]}</p><h4 class="text-xs font-semibold text-slate-500 mb-2">Personality</h4><div class="flex flex-wrap gap-2">${c[2].split(", ").map(t=>`<span class="px-3 py-1 rounded-full bg-slate-100 text-sm font-semibold">${t}</span>`).join("")}</div><h4 class="text-xs font-semibold text-slate-500 mt-5 mb-1">The mystery</h4><p class="text-slate-700">${c[3]}</p>${c[4]?`<h4 class="text-xs font-semibold text-slate-500 mt-5 mb-1">Signature quote</h4><p class="border-l-4 border-pink-500 pl-3 font-semibold">“${c[4]}”</p>`:""}<div class="flex flex-wrap gap-2 mt-6">${[["-1","Previous"],["1","Next"],["0","Back to gallery"]].map(a=>`<button data-n="${a[0]}" class="px-4 py-2 rounded-full border-2 border-slate-200 text-sm font-semibold hover:bg-slate-100">${a[1]}</button>`).join("")}</div></div></div>`,"max-w-4xl")}
mo.onclick=e=>{const c=e.target.closest("[data-c]"),n=e.target.closest("[data-n]");if(e.target.id=="bd"||e.target.closest(".x")||c){closeM();if(c&&c.dataset.c=="go")goC()}else if(n)n.dataset.n==0?closeM():openP(cur+ +n.dataset.n)};
document.addEventListener("keydown",e=>{if(mo.classList.contains("hidden"))return;if(e.key=="Escape")closeM();if(mb.querySelector("[data-n]")){if(e.key=="ArrowRight")openP(cur+1);if(e.key=="ArrowLeft")openP(cur-1)}});
document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>openM(b.dataset.m));
document.querySelectorAll(".wl").forEach(b=>b.onclick=()=>APPLY_URL?location.href=APPLY_URL:openM("wl"));
/* gallery */
const grid=$("#grid");let act=null;
C.forEach((c,i)=>{const b=document.createElement("button");b.className="gc group relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-white border-4 border-white shadow-[0_12px_36px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_22px_44px_rgba(15,23,42,0.22)] focus-visible:-translate-y-3 text-left";
b.innerHTML=`<img src="${IMGS[i]}" alt="${c[0]}, ${c[1]}" loading="lazy" class="w-full h-full object-cover"><span class="ov absolute inset-x-0 bottom-0 p-3 pt-10 text-white" style="background:linear-gradient(transparent,rgba(2,6,23,.9)) opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"><b class="block text-base tracking-tight">${c[0]}</b><span class="text-xs opacity-85">${c[1]}</span></span>`;
b.onclick=()=>{if(matchMedia("(hover:none)").matches&&act!==b){act&&act.classList.remove("on");b.classList.add("on");act=b;return}openP(i)};grid.append(b)});
grid.insertAdjacentHTML("beforeend",`<div class="aspect-square rounded-2xl sm:rounded-3xl border-2 border-dashed border-slate-300 bg-white/60 grid place-content-center text-center p-4 text-sm text-slate-500"><b class="text-3xl text-slate-900 tracking-tight">${(3500-C.length).toLocaleString()}</b>more g00z to be revealed as the collection develops</div>`);
document.addEventListener("click",e=>{if(act&&!e.target.closest(".gc")){act.classList.remove("on");act=null}});
/* roadmap */
const rm=$("#rm");
R.forEach((r,i)=>{const pc=r[1]=="Completed"?"bg-lime-300 text-slate-900":r[1]=="In progress"?"bg-cyan-300 text-slate-900":"bg-slate-100 text-slate-500";
const a=document.createElement("article");a.className="bg-white rounded-3xl shadow-[0_12px_36px_rgba(15,23,42,0.08)] overflow-hidden border border-transparent";
a.innerHTML=`<button class="w-full flex items-center gap-4 p-5 text-left" aria-expanded="false"><span class="shrink-0 w-10 h-10 rounded-full bg-slate-950 text-white grid place-items-center font-bold">${i+1}</span><b class="flex-1 text-lg tracking-tight">${r[0]}</b><span class="text-xs font-bold px-3 py-1 rounded-full ${pc}">${r[1]}</span></button><div class="hidden px-5 pb-5 sm:pl-[76px] text-slate-600 text-sm"><p>${r[2]}</p>${r[3].length?`<ul class="list-disc ml-5 mt-2">${r[3].map(x=>`<li>${x}</li>`).join("")}</ul>`:""}${r[4]?`<p class="mt-3 text-slate-500">${r[4]}</p>`:""}</div>`;
const bt=a.firstChild;bt.onclick=()=>{const o=a.lastChild.classList.toggle("hidden");bt.setAttribute("aria-expanded",!o);a.classList.toggle("border-violet-500",!o)};rm.append(a)});
rm.firstChild.firstChild.click();
/* tabs */
function tabs(box,panel,items,fn){items.forEach(it=>{const b=document.createElement("button");b.textContent=it[0];b.setAttribute("role","tab");b.onclick=()=>{[...box.children].forEach(x=>{const s=x===b;x.setAttribute("aria-selected",s);x.className="px-4 py-2 rounded-full text-sm font-semibold border "+(s?"bg-slate-950 text-white border-slate-950":"bg-white text-slate-700 border-slate-200 hover:bg-slate-100")});panel.innerHTML=`<p>${it[1]}</p>`;fn&&fn(it)};box.append(b)});box.firstChild.click()}
const pr=(el,ids)=>el.innerHTML=ids.map((i,k)=>`<img src="${IMGS[i]}" alt="${C[i][0]}, ${C[i][1]}" loading="lazy" class="rounded-3xl border-[5px] border-white shadow-[0_20px_36px_-18px_rgba(15,23,42,0.4)] aspect-square object-cover ${k?"mt-8":""}">`).join("");
tabs($("#tabs"),$("#tp"),A,it=>pr($("#pair"),it[2]));
tabs($("#ut"),$("#up"),U);
pr($("#pair2"),[12,16]);
[["x","X"],["discord","Discord"]].forEach(([k,n])=>{let e;if(LINKS[k]){e=document.createElement("a");e.href=LINKS[k];e.target="_blank";e.rel="noopener";e.className="px-6 py-2.5 rounded-full bg-slate-950 text-white text-sm font-semibold";e.textContent=n}else{e=document.createElement("span");e.className="px-5 py-2.5 rounded-full border border-dashed border-slate-300 bg-white/70 text-slate-500 text-sm font-semibold";e.textContent=n+" · soon"}$("#soc").append(e)});

/* whitelist flow */
const SK="g00zwl";
let S={h:"",w:"",c:"",p:"",a:{like:0,rt:0,cm:0},posted:false,dl:false,step:1,busy:false,msg:""};
try{Object.assign(S,JSON.parse(localStorage.getItem(SK)||"{}"),{busy:false,msg:""})}catch(e){}
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}};
let REF="";try{const r=new URLSearchParams(location.search).get("ref");if(r&&/^[A-Za-z0-9_]{1,15}$/.test(r)){REF=r.toLowerCase();localStorage.setItem("g00zref",REF)}else REF=localStorage.getItem("g00zref")||""}catch(e){}
const hnd=v=>v.trim().replace(/^https?:\/\/(www\.)?(x|twitter)\.com\//i,"").replace(/^@/,"").split(/[\/?#]/)[0];
const okH=()=>/^[A-Za-z0-9_]{1,15}$/.test(S.h);
const stat=v=>{const m=v.trim().match(/^https?:\/\/(www\.)?(x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/\d+/i);return m?m[3].toLowerCase():""};
const okW=()=>/^0x[a-fA-F0-9]{40}$/.test(S.w.trim());
const dn=k=>S.a[k]>=3;
const mine=()=>okH()&&stat(S.c)===S.h.toLowerCase();
const can1=()=>okH()&&dn("like")&&dn("rt")&&dn("cm")&&mine()&&okW();
const can2=()=>S.posted&&okH()&&stat(S.p)===S.h.toLowerCase();
const myLink=()=>location.origin+location.pathname+"?ref="+S.h.toLowerCase();
const IN="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm";
const BT=BK+" disabled:opacity-40 disabled:cursor-not-allowed";
const row=(k,t)=>`<div class="rounded-2xl bg-slate-50 border border-slate-100 p-3"><div class="flex items-center gap-2"><b class="text-sm flex-1">${t}</b>${WL.postUrl?`<a href="${WL.postUrl}" target="_blank" rel="noopener" class="text-xs font-semibold underline">Open post</a>`:`<span class="text-xs text-slate-400">Link soon</span>`}<button data-w="v-${k}" ${dn(k)?"disabled":""} class="px-3 py-1.5 rounded-full text-xs font-semibold ${dn(k)?"bg-lime-300 text-slate-900":"bg-slate-950 text-white"}">${dn(k)?"Verified":"Verify"}</button></div>${k=="cm"?`<input data-f="c" value="${S.c}" placeholder="Paste the link to your comment" autocomplete="off" class="${IN} mt-2">`:""}</div>`;
function wlHtml(){
if(S.step==3)return `<h3 class="text-2xl font-bold pr-8">Congratulations!</h3><p class="text-sm text-slate-600 mt-2">Your whitelist application has been submitted. Our team will manually review every application and add approved wallets to the whitelist.</p><p class="text-xs font-semibold text-slate-700 mt-5 mb-1">Your referral link</p><input readonly value="${myLink()}" class="${IN}"><div class="grid grid-cols-2 gap-3 mt-3"><button data-w="copy" class="py-3 rounded-xl border-2 border-slate-900 font-semibold text-sm hover:bg-slate-100">Copy link</button><button data-c="1" class="${BK}">Close</button></div>`;
if(S.step==2)return `<p class="text-xs font-bold text-violet-600">Step 2 of 2</p><h3 class="text-2xl font-bold mt-1 mb-4">Post and submit</h3><img id="cp" alt="Your g00z whitelist card" class="w-full aspect-video rounded-2xl bg-slate-100 object-cover"><a id="dl" data-w="dl" download="g00z-whitelist-card.png" class="block text-center mt-3 py-3 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 opacity-40 pointer-events-none">Download your card</a><p class="text-xs text-slate-500 mt-3">1. Download your card. 2. Press Post Now and attach the card to your post. 3. Paste your post link below.</p><div class="grid grid-cols-2 gap-3 mt-3"><button id="pn" data-w="post" disabled class="py-3 rounded-xl border-2 border-slate-900 font-semibold text-sm hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed">Post Now</button><button id="sb" data-w="submit" disabled class="${BT}">Submit</button></div>${S.posted?`<p class="text-xs font-semibold text-slate-700 mt-4 mb-1">Paste the link to your post</p><input data-f="p" value="${S.p}" placeholder="https://x.com/yourname/status/..." autocomplete="off" class="${IN}">`:""}<p id="wm" class="text-xs text-rose-600 mt-2 min-h-4">${S.msg}</p><button data-w="back" class="text-xs underline mt-1">Back</button>`;
return `<p class="text-xs font-bold text-violet-600">Step 1 of 2</p><h3 class="text-2xl font-bold mt-1">Join the g00z whitelist</h3><p class="text-sm text-slate-500 mt-1 mb-4">Complete the tasks, then continue.</p><label class="text-xs font-semibold text-slate-700">Your X username</label><div class="relative mt-1"><span class="absolute left-4 top-3 text-slate-400 text-sm">@</span><input data-f="h" value="${S.h}" placeholder="username" autocomplete="off" class="${IN} pl-8"></div><a id="hl" target="_blank" rel="noopener" class="hidden text-xs text-violet-600 underline"></a><div class="grid gap-2 mt-4">${row("like","Like our post")}${row("rt","Retweet our post")}${row("cm","Comment on our post")}</div><label class="block text-xs font-semibold text-slate-700 mt-4">Your EVM wallet address</label><input data-f="w" value="${S.w}" placeholder="0x..." autocomplete="off" class="${IN} mt-1"><p id="wm" class="text-xs text-rose-600 mt-2 min-h-4">${S.msg}</p><button id="nx" data-w="next" disabled class="${BT} mt-1">Next</button>`}
function wlRefresh(){const n=$("#nx"),s=$("#sb"),l=$("#hl"),pn=$("#pn");if(pn)pn.disabled=!S.dl;if(n)n.disabled=!can1();if(s)s.disabled=!can2()||S.busy;if(l){l.classList.toggle("hidden",!okH());l.href="https://x.com/"+S.h;l.textContent="x.com/"+S.h}}
function wlDraw(){mb.innerHTML=XB+wlHtml();wlRefresh();if(S.step==2)wlPaint()}
function wlOpen(){show(wlHtml(),"max-w-lg");wlRefresh();if(S.step==2)wlPaint()}

const LD=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
function rr(x,a,b,w,h,r){x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)}
function chd(x,i,cx,cy,s,rot){if(!i)return;x.save();x.translate(cx,cy);x.rotate(rot*Math.PI/180);x.shadowColor="rgba(0,0,0,.4)";x.shadowBlur=40;x.shadowOffsetY=18;rr(x,-s/2-10,-s/2-10,s+20,s+20,40);x.fillStyle="#fff";x.fill();x.shadowColor="transparent";rr(x,-s/2,-s/2,s,s,30);x.clip();x.drawImage(i,-s/2,-s/2,s,s);x.restore()}
async function wlPaint(){
try{await Promise.race([document.fonts.load("800 64px Outfit"),new Promise(r=>setTimeout(r,1500))])}catch(e){}
const n=IMGS.length;let k=0;for(const c of S.h.toLowerCase())k=(k*31+c.charCodeAt(0))%n;
const [a,b,c,lg]=await Promise.all([IMGS[k],IMGS[(k+7)%n],IMGS[(k+13)%n],LOGO].map(LD));
const cv=document.createElement("canvas");cv.width=1200;cv.height=675;const x=cv.getContext("2d");
const g=x.createLinearGradient(0,0,1200,675);g.addColorStop(0,"#3b0a8c");g.addColorStop(.55,"#7c3aed");g.addColorStop(1,"#ec4899");x.fillStyle=g;x.fillRect(0,0,1200,675);
[[1050,60,300,"#19d9e8"],[80,640,280,"#b9f20a"],[560,690,240,"#ff3ea5"]].forEach(([p,q,r,col])=>{const rg=x.createRadialGradient(p,q,0,p,q,r);rg.addColorStop(0,col+"99");rg.addColorStop(1,col+"00");x.fillStyle=rg;x.fillRect(0,0,1200,675)});
chd(x,b,650,235,230,-10);chd(x,c,1055,210,210,8);chd(x,a,880,385,360,-3);
if(lg)x.drawImage(lg,56,52,270,Math.round(270*lg.height/lg.width));
x.fillStyle="rgba(255,255,255,.85)";x.font="600 26px 'Plus Jakarta Sans',Outfit,sans-serif";x.fillText("Whitelist application",60,270);
let fs=76;const hf=()=>x.font="800 "+fs+"px Outfit,'Plus Jakarta Sans',sans-serif";hf();while(x.measureText("@"+S.h).width>470&&fs>28){fs-=4;hf()}
x.fillStyle="#fff";x.fillText("@"+S.h,58,350);
const w=S.w.trim(),sw=w.slice(0,6)+"…"+w.slice(-4);x.font="600 28px 'Plus Jakarta Sans',sans-serif";const tw=x.measureText(sw).width+44;rr(x,60,385,tw,56,28);x.fillStyle="rgba(255,255,255,.2)";x.fill();x.fillStyle="#fff";x.fillText(sw,82,423);
x.font="800 34px Outfit,sans-serif";x.fillText("Stay a Little Weird.",60,590);x.font="500 22px 'Plus Jakarta Sans',sans-serif";x.fillStyle="rgba(255,255,255,.85)";x.fillText("3,500 unique creatures on Robinhood Chain",60,626);
cv.toBlob(bl=>{const u=URL.createObjectURL(bl),im=$("#cp"),d=$("#dl");if(!im||!d)return;im.src=u;d.href=u;d.classList.remove("opacity-40","pointer-events-none")},"image/png")}
async function wlSend(){
if(!WL.url||!WL.key){S.msg="Applications aren’t open yet. Please check back soon.";return wlDraw()}
S.busy=true;S.msg="Submitting...";wlDraw();
try{const r=await fetch(WL.url+"/rest/v1/wl_applications",{method:"POST",headers:{apikey:WL.key,Authorization:"Bearer "+WL.key,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({x_handle:S.h.toLowerCase(),wallet:S.w.trim().toLowerCase(),comment_link:S.c.trim(),post_link:S.p.trim(),referred_by:REF&&REF!=S.h.toLowerCase()?REF:null})});
if(r.ok){S.step=3;S.msg=""}else S.msg=r.status==409?"This X account or wallet has already applied.":"Something went wrong. Please try again."}
catch(e){S.msg="Network error. Please try again."}
S.busy=false;save();wlDraw()}
mb.addEventListener("click",e=>{const a=e.target.closest("[data-w]");if(!a)return;const w=a.dataset.w;S.msg="";
if(w.startsWith("v-")){const k=w.slice(2);if(!okH())S.msg="Enter your X username first.";else if(k=="cm"&&!mine())S.msg="Paste the link to your own comment first (it must come from your account).";else{S.a[k]++;if(!dn(k))S.msg="Not confirmed yet. Complete the task on X, then press Verify again."}save();wlDraw()}
else if(w=="next"&&can1()){S.step=2;save();wlDraw()}
else if(w=="dl"){S.dl=true;save();wlRefresh();return}
else if(w=="back"){S.step=1;save();wlDraw()}
else if(w=="post"){const t=(WL.projectX?"@"+WL.projectX+" ":"")+"I just applied for the g00z whitelist.\n\ng00z is a universe of 3,500 unique slime-mutant characters, each with its own personality and hidden story. Built for Robinhood Chain.\n\nStay a little weird.\n"+myLink();window.open("https://x.com/intent/post?text="+encodeURIComponent(t),"_blank","noopener");S.posted=true;save();wlDraw()}
else if(w=="submit"&&can2()&&!S.busy)wlSend();
else if(w=="copy"){navigator.clipboard&&navigator.clipboard.writeText(myLink());toast("Link copied")}});
mb.addEventListener("input",e=>{const f=e.target.dataset.f;if(!f)return;S[f]=f=="h"?hnd(e.target.value):e.target.value;save();wlRefresh()});
/* active nav link */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll(".lk").forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
SEC.forEach(s=>io.observe($("#"+s[0])));
