/* v20: Chef Catch arcade game + storm effects for the wheel */
(function(){
"use strict";
var RL=window.RL,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,AC,muted=false;
try{muted=localStorage.getItem("rl_mute")==="1";}catch(e){}
function beep(f,d,type,v){if(muted)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();var o=AC.createOscillator(),g=AC.createGain();o.type=type||"square";o.frequency.value=f;g.gain.value=v||.04;g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
function soundLabel(){return muted?"🔇":"🔊";}
document.addEventListener("click",function(e){var b=e.target.closest("[data-mute]");if(!b)return;muted=!muted;b.textContent=soundLabel();try{localStorage.setItem("rl_mute",muted?"1":"0");}catch(x){}});
/* storm: a few soft flashes (never more than 2 per second), bolts, ticks */
function storm(box){
  var w=box.querySelector(".ww"),wl=box.querySelector(".wl");if(!w)return;
  if(calm)return;
  var sky=document.createElement("div");sky.className="sky";w.appendChild(sky);
  var t0=performance.now(),last=-1,flash=0,n=wl.children.length;
  (function f(now){
    if(!w.isConnected||now-t0>2700){sky.remove();if(w.isConnected){beep(523,.15,"triangle",.08);setTimeout(function(){beep(784,.35,"triangle",.08);},130);}return;}
    var m=getComputedStyle(wl).transform.match(/matrix\(([^)]+)/);
    if(m){var p=m[1].split(","),seg=Math.floor(((Math.atan2(+p[1],+p[0])*180/Math.PI+360)%360)/(360/n));
      if(seg!==last){last=seg;beep(1100,.03);var i=w.querySelector("i");i.animate([{rotate:"-25deg"},{rotate:"0deg"}],{duration:90});}}
    if(now-flash>650){flash=now;var x=Math.random()<.5?8+Math.random()*12:80+Math.random()*12,d="M"+x+" 0",y=0;while(y<100){y+=14;d+=" L"+(x+Math.random()*14-7)+" "+y;}
      sky.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="'+d+'"/></svg>';sky.animate([{opacity:0},{opacity:1,offset:.15},{opacity:0}],{duration:420,fill:"forwards"});beep(70,.3,"sawtooth",.06);}
    requestAnimationFrame(f);
  })(t0);
}
/* Chef Catch */
var best=0;try{best=+localStorage.getItem("rl_best_catch")||0;}catch(e){}
function play(){
  var K=window.RLkit,TR=K.TR;
  K.show('<h2 class="wc">🧑‍🍳 Chef Catch</h2><p class="wc" id="cq">'+TR("Catch only the ingredients in the order. Drag, or use the arrow keys.","Sirf order wali cheezein pakrein. Ungli se kheenchein ya arrow keys dabayein.")+'</p><canvas id="cv" width="320" height="380" tabindex="0" aria-label="Chef Catch game"></canvas><div class="wc"><button class="btn" id="go">▶ '+TR("Start","Shuru")+'</button> <button class="btn alt" data-mute="1" aria-label="Sound">'+soundLabel()+'</button></div>');
  var box=document.querySelector("dialog.gm[open]"),cv=box.querySelector("#cv"),c=cv.getContext("2d"),go=box.querySelector("#go"),x=160,run=false,items,order,need,score,lives,level,combo,gap,prev,pops,key=0;
  function emo(k){var t=K.T.find(function(t){return t[0]===k;});return t?t[1]:"🍽️";}
  function next(){var l=RL.R.filter(function(r){var n=K.needs(r).filter(function(x){return x.a.length===1;});return r.src!=="new"&&n.length>3&&n.length<9;});
    order=l[Math.floor(Math.random()*l.length)];need=[];K.needs(order).forEach(function(x){if(x.a.length===1&&need.length<5&&need.every(function(k){return emo(k)!==emo(x.a[0]);}))need.push(x.a[0]);});order.need=need.slice();}
  function draw(){
    var g=c.createLinearGradient(0,0,0,380);g.addColorStop(0,"#1e1b4b");g.addColorStop(1,"#831843");c.fillStyle=g;c.fillRect(0,0,320,380);
    c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.font="bold 14px sans-serif";
    if(order){c.fillText(order.e+" "+order.n,160,16);order.need.forEach(function(k,i){var px=160+(i-(order.need.length-1)/2)*60,have=need.indexOf(k)<0;c.globalAlpha=have?.35:1;c.font="24px sans-serif";c.fillText(emo(k),px,44);c.font="9px sans-serif";c.fillText((have?"✓ ":"")+k.split(" ")[0],px,64);c.globalAlpha=1;});}
    (items||[]).forEach(function(o){c.font="32px sans-serif";c.fillText(o.e,o.x,o.y);c.font="bold 10px sans-serif";c.fillText(o.k,o.x,o.y+23);});
    c.font="44px sans-serif";c.fillText("🧺",x,345);
    (pops||[]).forEach(function(p){c.globalAlpha=Math.max(0,p.l);c.font="bold 18px sans-serif";c.fillText(p.t,p.x,p.y);c.globalAlpha=1;});
    if(score!==undefined){c.textAlign="left";c.font="bold 13px sans-serif";c.fillText("⭐ "+score+"  L"+level,8,370);c.textAlign="right";c.fillText("❤️".repeat(Math.max(0,lives)),312,370);}
  }
  function frame(now){
    if(!run||!cv.isConnected||!box.open){run=false;return;}
    var dt=Math.min(.05,(now-prev)/1000);prev=now;x=Math.max(24,Math.min(296,x+key*320*dt));gap-=dt;
    if(gap<=0){var good=Math.random()<.55,all=K.T.map(function(t){return t[0];}).filter(function(k){return order.need.indexOf(k)<0;}),k=good?need[Math.floor(Math.random()*need.length)]:all[Math.floor(Math.random()*all.length)];items.push({k:k,e:emo(k),x:30+Math.random()*260,y:80});gap=Math.max(.45,1-level*.07);}
    items=items.filter(function(o){o.y+=(95+level*18)*dt;
      if(o.y>325&&o.y<360&&Math.abs(o.x-x)<34){var i=need.indexOf(o.k);
        if(i>-1){need.splice(i,1);combo++;score+=10*combo;pops.push({t:"+"+10*combo,x:o.x,y:300,l:1});beep(600+combo*80,.1,"triangle",.08);}
        else if(order.need.indexOf(o.k)<0){lives--;combo=0;pops.push({t:"❌",x:o.x,y:300,l:1});beep(120,.25,"sawtooth",.08);}
        return false;}
      return o.y<370;});
    pops=pops.filter(function(p){p.y-=40*dt;p.l-=dt*1.4;return p.l>0;});
    if(!need.length){score+=50;level++;items=[];combo=0;K.party(order.e,14);next();pops.push({t:"LEVEL "+level+"!",x:160,y:190,l:1.5});}
    draw();
    if(lives<=0){run=false;best=Math.max(best,score);try{localStorage.setItem("rl_best_catch",best);}catch(e){}
      c.fillStyle="#000b";c.fillRect(0,0,320,380);c.fillStyle="#fff";c.textAlign="center";c.font="bold 26px sans-serif";c.fillText("Game over",160,160);c.font="18px sans-serif";c.fillText("Score "+score+" · Best "+best,160,200);go.textContent="↻ "+TR("Play again","Dobara khelein");go.style.display="";return;}
    requestAnimationFrame(frame);
  }
  function move(e){var b=cv.getBoundingClientRect();x=Math.max(24,Math.min(296,(e.clientX-b.left)*320/b.width));}
  cv.addEventListener("pointermove",move);cv.addEventListener("pointerdown",move);
  cv.addEventListener("keydown",function(e){if(e.key==="ArrowLeft"){key=-1;e.preventDefault();}if(e.key==="ArrowRight"){key=1;e.preventDefault();}});
  cv.addEventListener("keyup",function(){key=0;});
  go.onclick=function(){items=[];pops=[];score=0;lives=3;level=1;combo=0;gap=0;next();run=true;go.style.display="none";cv.focus({preventScroll:true});prev=performance.now();requestAnimationFrame(frame);};
  draw();
}
window.RLfun={storm:storm,catch:play,label:soundLabel};
var s=document.createElement("style");s.textContent=".ww:before{content:\"\";position:absolute;inset:-22px;border-radius:50%;background:radial-gradient(circle,#312e81 55%,#0f172a)}.wl,.wb{z-index:1}.wb{z-index:4}#cv{display:block;width:100%;max-width:340px;margin:0 auto 10px;border-radius:18px;touch-action:none;border:3px solid #f59e0b}.sky{position:absolute;inset:-18px;pointer-events:none;border-radius:50%;background:radial-gradient(circle,transparent 45%,#93c5fd55 62%,transparent 72%);z-index:3}.sky svg{width:100%;height:100%;overflow:visible}.sky path{fill:none;stroke:#fef08a;stroke-width:2.5;vector-effect:non-scaling-stroke;filter:drop-shadow(0 0 6px #60a5fa)}.wl{box-shadow:0 0 0 4px #7c2d12,0 0 28px #f59e0b99,inset 0 0 30px #0008!important;border-style:dotted!important;border-color:#fef08a!important}.ww>i{text-shadow:0 2px 6px #000;font-size:32px!important}";document.head.appendChild(s);
})();
