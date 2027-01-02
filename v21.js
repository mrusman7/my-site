/* v21: Chef Quest = choose a dish, catch its ingredients one by one, cook it, earn stars */
(function(){
"use strict";
var RL=window.RL,K,R=RL.R,esc=RL.esc,q={},stars={};
try{stars=JSON.parse(localStorage.getItem("rl_quest")||"{}");}catch(e){}
function emo(k){var t=K.T.find(function(t){return t[0]===k;});return t?t[1]:"🍽️";}
function list(r){var a=[];K.needs(r).forEach(function(x){if(x.a.length===1&&a.indexOf(x.a[0])<0)a.push(x.a[0]);});return a;}
function levels(){return R.filter(function(r){var n=list(r).length;return r.src!=="new"&&n>=3&&n<=8&&r.m.length>1;}).sort(function(a,b){return list(a).length-list(b).length||a.id-b.id;}).slice(0,15);}
function box(){return document.querySelector("dialog.gm[open]");}
function on(sel,fn){box().querySelector(sel).onclick=function(e){e.stopPropagation();fn();};}
function menu(){
  K=window.RLkit;var T=K.TR,L=levels(),done=L.filter(function(r){return stars[r.id];}).length,total=L.reduce(function(s,r){return s+(stars[r.id]||0);},0);
  var open=1+L.reduce(function(m,r,i){return stars[r.id]?Math.max(m,i+1):m;},0);
  K.show('<div class="qh"><h2>👨‍🍳 Chef Quest</h2><p>'+T("Pick a dish, catch its ingredients, then cook it.","Dish chunein, cheezein pakrein, phir pakayein.")+'</p><b>⭐ '+total+" · 🏅 "+(done>=10?"Master Chef":done>=5?"Sous Chef":done?"Cook":T("New cook","Naya cook"))+'</b></div><div class="ql">'+L.map(function(r,i){var lock=false;return '<button class="qc c'+i%5+'" data-l="'+r.id+'"'+(lock?" disabled":"")+"><span>"+(lock?"🔒":r.e)+"</span><b>"+esc(r.n)+"</b><small>Level "+(i+1)+" · "+("⭐".repeat(stars[r.id]||0)||"☆☆☆")+"</small></button>";}).join("")+"</div>");
  box().querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(e){e.stopPropagation();brief(R.find(function(r){return r.id===+b.dataset.l;}));};});
}
function brief(r){
  var T=K.TR,n=list(r);q={r:r,need:n};
  K.show('<div class="qh"><div class="big-e">'+r.e+"</div><h2>"+esc(r.n)+"</h2><p>"+T("Do you want to cook this dish? First collect these, one at a time:","Kya yeh dish banani hai? Pehle yeh cheezein bari bari ikathi karein:")+'</p></div><div class="wc">'+n.map(function(k,i){return '<span class="qi">'+(i+1)+". "+emo(k)+" "+esc(k)+"</span>";}).join("")+'</div><button class="btn big qg" id="qs">▶ '+T("Start catching","Pakarna shuru karein")+"</button>");
  on("#qs",catching);
}
function catching(){
  var T=K.TR,r=q.r,n=q.need;
  K.show('<div id="ask" aria-live="assertive"></div><div class="tray"></div><canvas id="cv" width="320" height="360" tabindex="0" aria-label="Catch game"></canvas>');
  var b=box(),cv=b.querySelector("#cv"),c=cv.getContext("2d"),x=160,at=0,lives=3,items=[],gap=0,since=0,key=0,prev=performance.now(),msg="",mt=0;
  function ask(){b.querySelector("#ask").innerHTML=T("Now catch","Ab pakrein")+": <b>"+emo(n[at])+" "+esc(n[at])+"</b>";b.querySelector(".tray").innerHTML="🧺 "+n.map(function(k,i){return '<span class="'+(i<at?"got":"")+'">'+(i<at?emo(k):"○")+"</span>";}).join("")+" <i>"+"❤️".repeat(lives)+"</i>";}
  function move(e){var z=cv.getBoundingClientRect();x=Math.max(26,Math.min(294,(e.clientX-z.left)*320/z.width));}
  cv.onpointermove=cv.onpointerdown=move;
  cv.onkeydown=function(e){if(e.key==="ArrowLeft"||e.key==="ArrowRight"){key=e.key==="ArrowLeft"?-1:1;e.preventDefault();}};cv.onkeyup=function(){key=0;};
  ask();cv.focus({preventScroll:true});
  requestAnimationFrame(function f(now){
    if(!cv.isConnected||!b.open)return;
    var dt=Math.max(0,Math.min(.05,(now-prev)/1000));prev=now;x=Math.max(26,Math.min(294,x+key*320*dt));gap-=dt;mt-=dt;
    if(gap<=0){var k=n[at];if(since<2&&Math.random()<.6){var others=K.T.map(function(t){return t[0];}).filter(function(o){return emo(o)!==emo(n[at]);});k=others[Math.floor(Math.random()*others.length)];since++;}else since=0;
      items.push({k:k,x:34+Math.random()*252,y:-20});gap=.85;}
    var hit=null;items=items.filter(function(o){o.y+=(105+at*8)*dt;if(o.y>292&&o.y<330&&Math.abs(o.x-x)<36){hit=o;return false;}return o.y<380;});
    if(hit){if(hit.k===n[at]){at++;msg="✅ "+T("Great!","Shabash!");items=[];}else{lives--;msg="❌ "+T("Not that one","Yeh nahi");}mt=.9;
      if(at===n.length){q.lives=lives;K.party(r.e,20);return cook(0);}
      ask();if(lives<=0){K.show('<div class="qh"><div class="big-e">😅</div><h2>'+T("Try again","Dobara koshish karein")+'</h2></div><button class="btn big qg" id="qs">↻ '+T("Play again","Dobara khelein")+"</button>");return on("#qs",catching);}}
    var g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,"#4c1d95");g.addColorStop(.6,"#be185d");g.addColorStop(1,"#f59e0b");c.fillStyle=g;c.fillRect(0,0,320,360);
    c.textAlign="center";c.textBaseline="middle";
    items.forEach(function(o){c.fillStyle="#ffffffee";c.beginPath();c.arc(o.x,o.y,25,0,7);c.fill();c.font="28px sans-serif";c.fillText(emo(o.k),o.x,o.y);c.fillStyle="#fff";c.font="bold 11px sans-serif";c.fillText(o.k,o.x,o.y+35);});
    c.font="52px sans-serif";c.fillText("🧺",x,320);
    if(mt>0){c.fillStyle="#fff";c.font="bold 22px sans-serif";c.fillText(msg,160,170);}
    requestAnimationFrame(f);
  });
}
function cook(i){
  var T=K.TR,r=q.r,m=RL.ST.lang==="ur"&&r.u&&r.u.m&&r.u.m.length===r.m.length?r.u.m:r.m;
  if(i>=m.length)return reward();
  var s=r.m[i].toLowerCase(),tool=/bake|oven/.test(s)?"🔥":/beat|whisk|mix|knead/.test(s)?"🥄":/fry|cook|boil|melt/.test(s)?"🍳":/chill|fridge|freez/.test(s)?"❄️":"🔪";
  K.show('<div class="qh"><h2>'+r.e+" "+T("Cook it","Ab pakayein")+'</h2><div class="qbar"><i style="width:'+i/m.length*100+'%"></i></div></div><div class="qpot"><div class="qtool">'+tool+"</div><div>"+q.need.map(emo).join("")+'</div></div><p class="qstep">'+(i+1)+"/"+m.length+" · "+esc(m[i])+'</p><button class="btn big qg" id="qs">'+tool+" "+T("Do this step","Yeh step karein")+"</button>");
  on("#qs",function(){var t=box().querySelector(".qtool");box().querySelector("#qs").disabled=true;
    if(t.animate)t.animate([{rotate:"0deg",translate:"0 0"},{rotate:"-30deg",translate:"-30px 6px"},{rotate:"30deg",translate:"30px 6px"},{rotate:"0deg",translate:"0 0"}],{duration:600,iterations:2});
    var here=box().querySelector(".qtool");setTimeout(function(){if(here.isConnected&&box())cook(i+1);},1200);});
}
function reward(){
  var T=K.TR,r=q.r,s=Math.max(1,q.lives);stars[r.id]=Math.max(stars[r.id]||0,s);try{localStorage.setItem("rl_quest",JSON.stringify(stars));}catch(e){}
  K.show('<div class="qh"><div class="big-e pop">'+r.e+"</div><h2>"+T("Your dish is ready!","Aap ki dish tayyar hai!")+'</h2><div class="qstars">'+"⭐".repeat(s)+"</div><p>"+esc(r.n)+'</p></div><button class="btn big qg" data-open="'+r.id+'">📖 '+T("Open the full recipe","Poori recipe kholein")+'</button><button class="btn big" id="qs">🗺️ '+T("Next level","Agla level")+"</button>");
  K.party("🎉",30);on("#qs",menu);
}
window.RLquest=menu;
var s=document.createElement("style");s.textContent=".qh{text-align:center;padding:14px;border-radius:18px;background:linear-gradient(135deg,#6d28d9,#be185d,#c2410c);color:#fff;margin:10px 0}.qh h2,.qh p{margin:6px 0;color:#fff}.big-e{font-size:70px}.pop{animation:qp .7s cubic-bezier(.2,1.6,.4,1)}@keyframes qp{from{scale:0}}.ql{display:grid;grid-template-columns:1fr 1fr;gap:10px}.qc{display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 6px;border:0;border-radius:18px;color:#fff;box-shadow:0 6px 16px #0004}.qc span{font-size:40px}.qc:disabled{filter:grayscale(.8);opacity:.6}.c0{background:linear-gradient(135deg,#be185d,#7e22ce)}.c1{background:linear-gradient(135deg,#0f766e,#1d4ed8)}.c2{background:linear-gradient(135deg,#c2410c,#b91c1c)}.c3{background:linear-gradient(135deg,#6d28d9,#1d4ed8)}.c4{background:linear-gradient(135deg,#15803d,#0f766e)}.qi{display:inline-block;margin:4px;padding:8px 12px;border-radius:20px;background:var(--card);border:2px solid #f59e0b;font-weight:700}.qg,.hq .btn{border:0!important;color:#fff!important}.qg{background:linear-gradient(90deg,#be185d,#c2410c)!important}#ask{text-align:center;font-size:20px;margin:8px 0}.tray{text-align:center;font-size:22px;margin-bottom:8px}.tray span{margin:0 3px}.tray i{font-style:normal;font-size:14px}.qpot{text-align:center;font-size:30px;padding:16px;border-radius:50% 50% 45% 45%/20% 20% 60% 60%;background:linear-gradient(#475569,#0f172a);margin:12px 20px}.qtool{font-size:58px}.qstep{font-weight:700;text-align:center;font-size:17px}.qbar{height:10px;border-radius:9px;background:#fff4}.qbar i{display:block;height:100%;border-radius:9px;background:#fde047}.qstars{font-size:40px}.hq .btn:nth-child(1){background:linear-gradient(135deg,#0f766e,#0369a1)!important}.hq .btn:nth-child(2){background:linear-gradient(135deg,#6d28d9,#be185d)!important}.hq .btn:nth-child(3){background:linear-gradient(135deg,#1d4ed8,#4338ca)!important}.hq .btn:nth-child(4){background:linear-gradient(135deg,#15803d,#0f766e)!important}.hq .btn:nth-child(5){background:linear-gradient(135deg,#c2410c,#b91c1c)!important}";document.head.appendChild(s);
})();
