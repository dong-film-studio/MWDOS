(()=>{
const {h,pad,esc,store}=MWD;
const FILES=[["Projects/","dir","Four years of footage. 412 views."],["Reports/","dir","Nothing to see here."],["Photos/","dir","Hollin Wood, night.\nOne gate. One half-worn sign."],["Roadmap.md","md","MWD 6: next month.\nSub goal: ???\nFind the charger."],["Budget.csv","csv","Props: funded.\nEngineer: underpaid."],["Sketch.png","png","MWD 2.0. Still no head."],["Backup.zip","zip","Do not open on camera."]];
let sel=FILES[3];
const apps={
files:{label:"Files",desc:"browse ~/home",cap:"~/home",render(b){FILES.forEach(f=>{const r=h("button","r"+(f===sel?" s":""),`<span>${f[0]}</span><span class="k">${f[1]}</span>`);r.onclick=()=>{sel=f;MWD.api.open("files",1);[...document.querySelectorAll(".ln")].length;MWD.api.lanes().forEach(l=>{if(l.id==="files"||l.id==="notes"){l.body.innerHTML="";apps[l.id].render(l.body,l)}})};b.append(r)})}},
notes:{label:"Notes",desc:"follows Files",cap:"linked",render(b){if(MWD.api.lanes().some(x=>x.id==="files"))b.append(h("div","m thread","◂ following Files"));b.append(h("h2","",esc(sel[0])));sel[2].split("\n").forEach((t,i)=>b.append(h("div","ni",`<span class="m mu">${pad(i+1)}</span><span>${esc(t)}</span>`)))}},
tasks:{label:"Tasks",desc:"checklist, saved",cap:"saved",render(b){let T;try{T=JSON.parse(store("mwd.tasks"))}catch(e){}T=T||[["Find the charger",0],["Release MWD 6",0],["Finish the sub goal",0]];
 const save=()=>store("mwd.tasks",JSON.stringify(T)),draw=()=>{b.innerHTML="";T.forEach(t=>{const r=h("button","r"+(t[1]?" s":""),`<span>${esc(t[0])}</span><span class="k">${t[1]?"done":"open"}</span>`);r.onclick=()=>{t[1]=t[1]?0:1;save();draw()};b.append(r)});
  const f=h("form","","<input class=add placeholder='Add a task'>");f.onsubmit=e=>{e.preventDefault();const v=f.firstChild.value.trim();if(v){T.push([v,0]);save();draw()}};b.append(f)};draw()}}
};
MWD.start({key:"desktop",name:"MWD",apps,chips:["files","notes","tasks"],open:["files","notes"],
 groups:[["Everyday",["files","notes","tasks"]]],
 layouts:{Work:["files","notes","tasks"],Focus:["notes"],"Files and notes":["files","notes"]},
 boot:["<b>MWD OS</b> 0.2","lanes ........ ok","reflow: phone · tablet · desktop ........ ok","lane 00: quiet","","<b>tap anywhere to enter</b>"]});
})();
