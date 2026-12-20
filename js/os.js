(()=>{
const $=s=>document.querySelector(s),h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e},pad=n=>String(n).padStart(2,"0"),esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const FILES=[["Projects/","dir","Four years of footage. 412 views."],["Reports/","dir","Nothing to see here."],["Photos/","dir","Hollin Wood, night.\nOne gate. One half-worn sign."],["Roadmap.md","md","MWD 6: next month.\nSub goal: ???\nFind the charger."],["Budget.csv","csv","Props: funded.\nEngineer: underpaid."],["Sketch.png","png","MWD 2.0. Still no head."],["Backup.zip","zip","Do not open on camera."]];
const st={open:[],sel:FILES[3],notes:[],scene:"3"};
const lanes=$("#lanes"),tabs=$("#tabs"),cmd=$("#cmd"),root=document.documentElement;
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}};
const setAccent=c=>{root.style.setProperty("--ac",c);store("ac",c)};
const full=()=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{(root.requestFullscreen||root.webkitRequestFullscreen||(()=>{})).call(root,{navigationUI:"hide"});navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}};
const refresh=id=>{const L=st.open.find(l=>l.id===id);if(L){L.body.innerHTML="";APPS[id].render(L.body,L)}};
const notify=x=>{st.notes.push({t:new Date().toTimeString().slice(0,5),x:esc(x)});refresh("inbox");layout()};

const APPS={
files:{label:"Files",cap:"~/home",render(b){FILES.forEach(f=>{const r=h("button","r"+(f===st.sel?" s":""),`<span>${f[0]}</span><span class="k">${f[1]}</span>`);r.onclick=()=>{st.sel=f;refresh("files");refresh("notes")};b.append(r)})}},
notes:{label:"Notes",cap:"linked",render(b){if(st.open.some(x=>x.id==="files"))b.append(h("div","m thread","◂ following Files"));b.append(h("h2","",esc(st.sel[0])));st.sel[2].split("\n").forEach((t,i)=>b.append(h("div","ni",`<span class="m mu">${pad(i+1)}</span><span>${esc(t)}</span>`)))}},
inbox:{label:"Lane 00",cap:"quiet",render(b){if(!st.notes.length)b.append(h("p","mu","Nothing waiting. Nothing will interrupt you."));st.notes.slice().reverse().forEach(n=>b.append(h("div","ni",`<span class="m mu">${n.t}</span><span>${n.x}</span>`)))}},
chat:{label:"Stream",cap:()=>"chat · "+MWDChat.titles[st.scene],render(b,L){const f=h("div","feed");b.append(h("div","m mu","LIVE · "+(1200+(Math.random()*400|0))+" watching"),f);L.ctl=MWDChat.play(st.scene,m=>MWDChat.append(f,m,60));L.ctl.start();L.stop=()=>L.ctl.stop()}},
map:{label:"Sightings",cap:"live",render(b,L){
 const info=h("div","m mu"),c=h("canvas","map");b.append(info,c);b.style.overflow="hidden";const x=c.getContext("2d");
 let s=7,rnd=()=>(s=s*16807%2147483647)/2147483647,P=[];for(let i=0;i<400;i++){const dark=rnd()<.7;P.push({x:(dark?rnd()*.55:rnd())+.02,y:rnd()*.9+.05,a:rnd()*6.28,w:.3+rnd()*.6})}
 let t0=performance.now(),raf,live=1;
 const draw=now=>{if(!live)return;const dp=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;if(c.width!==W*dp){c.width=W*dp;c.height=H*dp}x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,H);
  x.strokeStyle="#2A313B";x.lineWidth=1;for(let i=1;i<10;i++){x.beginPath();x.moveTo(W*i/10,0);x.lineTo(W*i/10,H);x.moveTo(0,H*i/10);x.lineTo(W,H*i/10);x.stroke()}
  x.fillStyle="rgba(0,0,0,.28)";x.fillRect(0,0,W*.55,H);
  const ac=getComputedStyle(root).getPropertyValue("--ac"),n=Math.min(400,3+Math.floor(Math.pow((now-t0)/1000,1.7)));
  for(let i=0;i<n;i++){const p=P[i],px=p.x*W,py=p.y*H;x.strokeStyle="rgba(143,152,165,.35)";x.setLineDash([3,4]);x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(p.a-p.w)*40,py+Math.sin(p.a-p.w)*40);x.moveTo(px,py);x.lineTo(px+Math.cos(p.a+p.w)*40,py+Math.sin(p.a+p.w)*40);x.stroke();x.setLineDash([]);
   const r=3+(i===n-1?3*Math.abs(Math.sin(now/200)):0);x.fillStyle=ac;x.fillRect(px-r/2,py-r/2,r,r)}
  info.textContent="reported: "+n+" · trajectories: uncertain";raf=requestAnimationFrame(draw)};
 const re=h("button","chip","replay");re.onclick=()=>t0=performance.now();b.append(re);raf=requestAnimationFrame(draw);L.stop=()=>{live=0;cancelAnimationFrame(raf)}}},
settings:{label:"Settings",cap:"tokens",render(b){
 b.append(h("div","cap2 m","ACCENT"));[["amber","#E8A33D"],["cyan","#4FC3D9"],["green","#7BC47F"],["red","#E5534B"],["violet","#A78BFA"]].forEach(([n,c])=>{const x=h("button","chip",n);x.style.borderColor=c;x.onclick=()=>setAccent(c);b.append(x)});
 b.append(h("div","cap2 m","DENSITY"));[["comfortable",0],["tight",1]].forEach(([n,v])=>{const x=h("button","chip",n);x.onclick=()=>{document.body.classList.toggle("tight",!!v);store("tight",v)};b.append(x)});
 b.append(h("div","cap2 m","IMMERSION"));const f=h("button","chip","fullscreen"),k=h("button","chip","hide cursor");f.onclick=full;k.onclick=()=>document.body.classList.toggle("nocur");b.append(f,k)}}
};
const ALIAS={"00":"inbox",lane00:"inbox",stream:"chat",sightings:"map",set:"settings"};

function visible(){return Math.max(1,innerWidth>=1000?3:innerWidth>=640?2:1)}
function layout(){const n=visible();root.style.setProperty("--lw",n===1?"calc(100% - 44px)":100/n+"%");
 lanes.querySelectorAll(".ghost").forEach(g=>g.remove());if(st.open.length<n+1)lanes.append(h("section","ln ghost",`<div class="big m">${pad(st.open.length+1)}</div><div>Type below to open something here.</div>`));
 tabs.innerHTML="";st.open.forEach((L,i)=>{const t=h("button","tab",`<span>${pad(i+1)}</span>${APPS[L.id].label}`);t.onclick=()=>go(L);L.tab=t;tabs.append(t)});
 const q=h("button","tab"+(st.notes.length?" on":""),`<span>00</span>${st.notes.length?"<b></b>":""}`);q.setAttribute("aria-label","Lane 00 inbox, "+st.notes.length+" waiting");q.onclick=()=>open("inbox");tabs.append(q);mark()}
function mark(){const lw=(st.open[0]&&st.open[0].el.offsetWidth)||1,i=Math.round(lanes.scrollLeft/lw),n=visible();st.open.forEach((L,k)=>L.tab&&L.tab.classList.toggle("on",k>=i&&k<i+n))}
const go=L=>L.el.scrollIntoView({behavior:"smooth",inline:"start",block:"nearest"});
function open(id){id=ALIAS[id]||id;const a=APPS[id];if(!a)return false;let L=st.open.find(l=>l.id===id);
 if(!L){const el=h("section","ln"),cap=h("div","cap",`<span>${typeof a.cap==="function"?a.label+" · "+a.cap():a.label+" · "+a.cap}</span>`),x=h("button","x","×"),body=h("div","bd");x.setAttribute("aria-label","Close "+a.label);x.onclick=()=>close(id);cap.append(x);el.append(cap,body);el.setAttribute("aria-label",a.label);L={id,el,body};st.open.push(L);lanes.append(el);a.render(body,L)}
 layout();setTimeout(()=>go(L),30);return true}
function close(id){const L=st.open.find(l=>l.id===id);if(!L)return;L.stop&&L.stop();L.el.remove();st.open=st.open.filter(l=>l!==L);layout()}

function run(v){v=v.trim();if(!v)return;const [c,...r]=v.split(/\s+/),a=r.join(" "),k=c.toLowerCase();
 if(open(k)){if(k==="map"||k==="sightings"){}return}
 if(k==="open"&&open((a||"").toLowerCase()))return;
 if(k==="close")return close(ALIAS[a.toLowerCase()]||a.toLowerCase());
 if(k==="accent"&&a)return setAccent(a);
 if(k==="full"||k==="fullscreen")return full();
 if(k==="scene"&&MWDChat.scenes[a]){st.scene=a;close("chat");return open("chat")}
 if(k==="notify")return notify(a||"Test notification");
 if(k==="help"){notify("open <app> · close <app> · scene 3|4|11|12|13|15 · accent #hex · notify <text> · full");return open("inbox")}
 notify("Unknown command: "+v)}

$("#bar").onsubmit=e=>{e.preventDefault();run(cmd.value);cmd.value="";cmd.blur()};
["files","notes","chat","map","settings"].forEach(n=>{const c=h("button","chip",APPS[n].label);c.type="button";c.onclick=()=>open(n);$("#chips").append(c)});
$("#fs").onclick=full;$("#brand").onclick=()=>open("settings");
addEventListener("keydown",e=>{if(e.altKey&&e.code==="Space"||(e.key==="/"&&document.activeElement!==cmd)){e.preventDefault();cmd.focus()}else if(e.key==="Escape")cmd.blur();else if(e.key==="F11"){e.preventDefault();full()}});
lanes.addEventListener("scroll",mark,{passive:true});addEventListener("resize",layout);
const clk=()=>{$("#clk").textContent=new Date().toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).replace(",","")};clk();setInterval(clk,15000);
navigator.getBattery?navigator.getBattery().then(b=>{const u=()=>$("#bat").textContent=Math.round(b.level*100)+"%";u();b.onlevelchange=u}):$("#bat").textContent="ac";
if(store("ac"))setAccent(store("ac"));if(store("tight")==="1")document.body.classList.add("tight");

/* boot: tap to enter, which also goes fullscreen */
const boot=$("#boot"),Q=new URLSearchParams(location.search);
const start=()=>{boot.classList.add("off");if(!Q.has("nofull"))full();(Q.get("open")||"files,notes").split(",").forEach(open);if(Q.get("scene"))st.scene=Q.get("scene")};
if(Q.has("noboot")){boot.remove();start()}else{
 const L=["<b>MWD OS</b> 0.1","kernel: lanes ........ ok","reflow: phone · tablet · desktop ........ ok","lane 00: quiet","","<b>tap anywhere to enter</b>"];let i=0;
 const tick=()=>{if(i<L.length){boot.innerHTML+=L[i++]+"<br>";setTimeout(tick,i<5?260:0)}};tick();
 boot.onclick=boot.onkeydown=e=>{if(e.type==="click"||e.key==="Enter"||e.key===" "){boot.onclick=boot.onkeydown=null;start()}}}
layout();
})();
