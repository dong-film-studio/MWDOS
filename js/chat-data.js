/* Simulated chat, taken from the script's chat lines. A line starting with "!" is a flat TTS donation. */
(()=>{
const U=["murza","nova_x","gigaFrog","lilbeans","tilt_king","dan_mod","kiwi_fan","trouserwatch","sleepyjoe","bee_knees"];
const C=["#E8A33D","#4FC3D9","#7BC47F","#E5534B","#A78BFA","#F28DB2","#9BB7FF"];
const S={
3:["Reactions","play fearless for the outro bro its on a comeback trust","bro when you stood up earlier you weren’t wearing any trousers","nahhh thats crazy","Bee’s knees","!The news just announced you hitting the big milestone!","Check Faceless News."],
4:["?","?","????","!Have you seen this?","!The thing that fell out of the sky.","is this real","its on three continents","bro unmute"],
11:["bro take someone with you","who’s sponsoring this","trousers check","WHATS THE SUB GOAL"],
12:["bro this is how horror films start","the car is RIGHT THERE","is your torch ok","bro...","it was a toy on a stick, that was so clear","we were wrong chat","jack looked so peaceful, lil cutie","bro leave","this is the part where you die","someone save the stream link so we can find the body","yoooo wtf","where’s the guy","WHERE’S THE GUY","You better try and find some of their trousers, you seem to be in short supply","WHAT","WHAT THE F***","RUN","BRO RUN","ITS ACTUALLY THERE","RUN","ITS BEHIND YOU","GO GO GO","GET TO THE CAR"],
13:["DONT","bro DONT"],
15:[],
idle:["hi","first","lurking","sub goal when","play fearless","trousers check","o7","bro what"]
};
const T={3:"The Stream",4:"Faceless Studio",11:"The Drive",12:"The Woods",13:"The Chapel",15:"The Answer",idle:"Idle"};
const col=u=>C[[...u].reduce((a,c)=>a+c.charCodeAt(0),0)%C.length];
const mk=(r,i)=>r[0]==="!"?{user:"TTS",text:r.slice(1),tts:1}:{user:U[(i*7+3)%U.length],text:r,tts:0};
function play(scene,cb,o={}){
 o=Object.assign({speed:1,auto:true},o);scene=String(scene);
 const L=S[scene]||[],amb=o.ambient??["3","4","11","12","idle"].includes(scene);let i=0,t,dead=0;
 const emit=()=>{let m;if(i<L.length)m=mk(L[i],i++);else if(amb){const p=S.idle;m=mk(p[Math.random()*p.length|0],i++)}if(m)cb(m);return m};
 const loop=()=>{if(dead)return;const m=emit();if(m)t=setTimeout(loop,Math.max(900,Math.min(3200,500+m.text.length*55))/o.speed*(.7+Math.random()*.6))};
 return{start(){if(o.auto)loop()},next(){clearTimeout(t);emit()},stop(){dead=1;clearTimeout(t)}};
}
function append(f,m,max=40){
 const r=document.createElement("div");r.className="cm"+(m.tts?" tts":"");
 r.innerHTML=m.tts?'<span class="u">DONATION · TTS</span><span class="t"></span>':'<span class="u" style="color:'+col(m.user)+'">'+m.user+'</span><span class="t"></span>';
 r.lastChild.textContent=m.text;f.append(r);while(f.children.length>max)f.firstChild.remove();f.scrollTop=f.scrollHeight;
}
window.MWDChat={play,append,scenes:S,titles:T,order:["3","4","11","12","13","15","idle"]};
})();
