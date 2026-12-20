(()=>{
const {h,pad,esc,store}=MWD;
const J=(k,d)=>{try{return JSON.parse(store(k))||d}catch(e){return d}};
let F=J("desktop.files",[["Roadmap.md","MWD 6: next month.\nSub goal: ???\nFind the charger."],["Budget.csv","Props: funded.\nEngineer: underpaid."],["Photos.txt","Hollin Wood, night.\nOne gate. One half-worn sign."],["Sketch.txt","MWD 2.0. Still no head."],["Backup.txt","Do not open on camera."]]),sel=0;
const saveF=()=>store("desktop.files",JSON.stringify(F)),ref=()=>MWD.api.lanes().forEach(l=>{if(l.id==="files"||l.id==="notes"){l.body.innerHTML="";apps[l.id].render(l.body,l)}});
function listUI(b,T,save){const draw=()=>{b.innerHTML="";T.forEach((t,i)=>{const r=h("div","hr"+(t[1]?" dn":"")),m=h("button","hm",`<span>${esc(t[0])}</span><span class="k">${t[1]?"done":"open"}</span>`),e=h("button","ht","✎"),d=h("button","ht","×");
  e.setAttribute("aria-label","Edit item");d.setAttribute("aria-label","Delete item");m.onclick=()=>{t[1]=t[1]?0:1;save();draw()};e.onclick=()=>{const v=prompt("Edit",t[0]);if(v){t[0]=v;save();draw()}};d.onclick=()=>{T.splice(i,1);save();draw()};r.append(m,e,d);b.append(r)});
  const f=h("form","","<input class=add placeholder='Add an item' aria-label='Add an item'>");f.onsubmit=e=>{e.preventDefault();const v=f.firstChild.value.trim();if(v){T.push([v,0]);save();draw()}};b.append(f)};draw()}
const apps={
files:{label:"Files",desc:"create, rename, delete",cap:"~/home",glyph:"files",render(b){sel=Math.min(sel,F.length-1);
 F.forEach((f,i)=>{const r=h("button","r"+(i===sel?" s":""),`<span>${esc(f[0])}</span><span class="k">${esc((f[0].split(".").pop()||"").slice(0,4))}</span>`);r.onclick=()=>{sel=i;ref()};b.append(r)});
 const row=h("div","chiprow");row.style.marginTop="14px";[["new",()=>{const n=prompt("File name");if(n){F.push([n,""]);sel=F.length-1;saveF();ref()}}],["rename",()=>{const n=F[sel]&&prompt("Rename",F[sel][0]);if(n){F[sel][0]=n;saveF();ref()}}],["delete",()=>{if(F[sel]&&confirm("Delete "+F[sel][0]+"?")){F.splice(sel,1);sel=Math.max(0,sel-1);saveF();ref()}}]].forEach(([n,f])=>{const c=h("button","chip",n);c.onclick=f;row.append(c)});b.append(row)}},
notes:{label:"Notes",desc:"edit the selected file",cap:"linked",glyph:"notes",render(b){b.style.cssText="display:flex;flex-direction:column";if(!F[sel]){b.append(h("p","mu","No file selected. Create one in Files."));return}
 if(MWD.api.lanes().some(x=>x.id==="files"))b.append(h("div","m thread","◂ following Files"));b.append(h("h2","",esc(F[sel][0])));const t=h("textarea","ta");t.value=F[sel][1];t.setAttribute("aria-label","Edit "+F[sel][0]);t.oninput=()=>{F[sel][1]=t.value;saveF()};b.append(t)}},
tasks:{label:"Tasks",desc:"checklist, editable",cap:"saved",glyph:"tasks",render(b){const T=J("desktop.tasks",[["Find the charger",0],["Release MWD 6",0],["Finish the sub goal",0]]);listUI(b,T,()=>store("desktop.tasks",JSON.stringify(T)))}}
};
const types={
pad:(b,L,d,save)=>{b.style.cssText="display:flex;flex-direction:column";const t=h("textarea","ta");t.value=d.text||"";t.setAttribute("aria-label","Pad text");t.oninput=()=>{d.text=t.value;save()};b.append(t)},
list:(b,L,d,save)=>{d.items=d.items||[];listUI(b,d.items,save)}
};
MWD.start({key:"desktop",name:"MWD",apps,types,editable:true,chips:["files","notes","tasks"],open:["files","notes"],
 groups:[["Apps",["files","notes","tasks"]]],
 layouts:{Work:["files","notes","tasks"],Focus:["notes"],"Files and notes":["files","notes"]},
 boot:["<b>MWD OS</b> 0.3","lanes ........ ok","reflow: phone · tablet · desktop ........ ok","lane 00: quiet","","<b>tap anywhere to enter</b>"]});
})();
