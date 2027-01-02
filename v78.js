/* v78: new recipe page look. Only restyles and adds to the existing sheet, so every older feature stays. */
(function(){
var G="linear-gradient(90deg,#6d28d9,#be185d,#1d4ed8,#0f766e,#6d28d9)",P="#modal .sheet.r2";
var css=document.createElement("style");css.textContent=
P+" .sh-top{display:block;padding:0;background:var(--bg);color:var(--ink)}"+
P+" .hero3d{position:relative;height:min(420px,56vh);overflow:hidden;display:grid;place-items:center;perspective:none;background:linear-gradient(135deg,var(--c),#3b0764)}"+
P+" .hero3d .himg{width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;position:relative;z-index:1;border-radius:0;margin:0;transform:none;animation:none;box-shadow:none}"+
/* whole photo on top, a blurred copy of it fills the sides */
P+" .hero3d .r2blur{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);object-fit:cover;filter:blur(22px) brightness(.8);pointer-events:none}"+
P+" .sh-meta{margin-top:10px!important}"+
P+" .sh-top .x{position:absolute;right:12px;top:12px;z-index:3;background:#0008;color:#fff}"+
P+" .sh-meta{position:relative;z-index:2;margin:-38px 14px 0;padding:16px;border-radius:22px;background:var(--card);box-shadow:0 10px 30px rgba(0,0,0,.14)}"+
P+" .sh-meta .rno{color:#fff;background:"+G+";background-size:400% 100%;animation:rlflow 24s ease-in-out infinite alternate}"+
P+" .sh-meta h2{font:700 29px/1.15 Georgia,serif}"+
P+" .sh-meta .pills{margin-top:10px}"+P+" .sh-meta .pill{background:rgba(124,58,237,.1);color:var(--ink);border:0;text-shadow:none}"+
P+" .sh-body h3{font-family:Georgia,serif}"+P+" .sh-body>h3:after{content:'';display:block;width:52px;height:4px;margin-top:5px;border-radius:4px;background:linear-gradient(90deg,#6d28d9,#be185d)}"+
P+" .r2bar{display:flex;gap:8px;margin:0 0 10px}"+P+" .r2bar button{flex:1;padding:8px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer}"+
P+" .r2bar button[aria-pressed=true]{background:#6d28d9;border-color:#6d28d9;color:#fff}"+
P+" .ing{display:flex;flex-direction:column;gap:8px}"+
P+" .ing .tile{display:flex;flex-direction:row;align-items:center;gap:12px;text-align:left;width:100%;min-height:0;padding:8px 14px;transform:none;cursor:pointer}"+
P+" .ing .tile>:first-child{width:42px;height:42px;flex:none;margin:0;display:grid;place-items:center}"+P+" .ing .tile>:first-child>*{max-width:100%;max-height:100%}"+
P+" .ing .tile b{flex:1;margin:0;font-size:16px}"+P+" .ing .tile i{font-size:16px}"+P+" .ing .tile .q{margin:0 0 0 auto;text-align:right}"+
P+" .ing .tile.got{opacity:.5;text-decoration:line-through}"+
P+" ol.steps li{border-radius:18px;padding:14px;font-size:17px}"+P+" ol.steps .sn{width:38px;height:38px;flex:none;border:0;color:#fff;background:linear-gradient(135deg,#6d28d9,#be185d)}"+
P+" ol.steps li.done .sn{background:#0f766e}"+
P+" .r2chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}"+P+" .r2chips em{font-style:normal;font-size:13px;border-radius:99px;padding:2px 10px;background:rgba(124,58,237,.1)}"+
P+" .r2t{display:block;width:100%;margin-top:10px;padding:10px;border:2px solid #be185d;border-radius:14px;background:var(--card);color:var(--ink);font:700 15px system-ui;cursor:pointer}"+
P+" .r2foot{position:sticky;bottom:0;z-index:4;padding:10px 14px;background:var(--bg);border-top:1px solid var(--line)}"+
P+" .r2track{height:6px;border-radius:6px;background:var(--line);overflow:hidden;margin-bottom:8px}"+P+" .r2track i{display:block;height:100%;width:0;background:linear-gradient(90deg,#6d28d9,#be185d);transition:width .3s}"+
P+" .r2foot .btn{width:100%;margin:0;border:0;color:#fff;background:"+G+";background-size:400% 100%;animation:rlflow 24s ease-in-out infinite alternate}"+
"#modal .sheet.r2{overflow:clip}"+
"@media(prefers-reduced-motion:reduce){"+P+" .rno,"+P+" .r2foot .btn{animation:none}}";
document.head.appendChild(css);
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function ur(){return window.RL&&RL.ST.lang==="ur";}
function timer(btn,min){
  var iv=0,idle="⏱️ "+(ur()?min+" minute ka timer":"Start "+min+" minute timer");btn.textContent=idle;
  btn.onclick=function(){
    if(iv){clearInterval(iv);iv=0;btn.textContent=idle;return;}
    var end=Date.now()+min*60000;
    function tick(){if(!btn.isConnected){clearInterval(iv);return;}var s=Math.max(0,Math.round((end-Date.now())/1000));btn.textContent=s?"⏳ "+Math.floor(s/60)+":"+("0"+s%60).slice(-2)+" ✕":"🔔 "+(ur()?"Waqt poora, check karein!":"Time is up, check it!");if(!s){clearInterval(iv);iv=0;if(navigator.vibrate)navigator.vibrate([300,150,300]);}}
    iv=setInterval(tick,500);tick();
  };
}
function enhance(){
  var s=document.querySelector("#modal .sheet");if(!s||s.classList.contains("r2")||!window.RL)return;
  var r=RL.byId(RL.modalId),ing=s.querySelector(".sh-body>.ing"),steps=s.querySelector(".sh-body>ol.steps"),cook=s.querySelector('[data-act="cook"]');
  if(!r||!ing||!steps||!cook)return;
  s.classList.add("r2");
  var img=s.querySelector(".hero3d .himg");
  if(img){var back=el("img","r2blur");back.src=img.getAttribute("src");back.alt="";back.setAttribute("aria-hidden","true");img.parentNode.insertBefore(back,img);}
  var tiles=[].slice.call(ing.querySelectorAll(".tile")),qs=tiles.map(function(t){t.setAttribute("role","button");t.tabIndex=0;t.setAttribute("aria-pressed","false");
    function tog(){t.setAttribute("aria-pressed",t.classList.toggle("got"));}
    t.addEventListener("click",tog);t.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();tog();}});
    var q=t.lastElementChild;q.classList.add("q");return {e:q,t:q.textContent};});
  if(window.RL_scale){var bar=el("div","r2bar");[[.5,ur()?"Aadha":"Half"],[1,ur()?"Asal":"Original"],[2,ur()?"Double":"Double"]].forEach(function(x){
    var b=el("button",0,x[1]);b.type="button";b.setAttribute("aria-pressed",x[0]===1);
    b.onclick=function(){[].forEach.call(bar.children,function(c){c.setAttribute("aria-pressed",c===b)});qs.forEach(function(q){q.e.textContent=x[0]===1?q.t:RL_scale(q.t,x[0]);});};bar.appendChild(b);});
    ing.parentNode.insertBefore(bar,ing);}
  var names=r.i.filter(function(x){return x[0]!=="#";}).map(function(x){return x[0];});
  var en=RL.steps(r);
  [].forEach.call(steps.children,function(li,i){
    var box=li.lastElementChild,t=String(en[i]&&en[i].en||"").toLowerCase();
    var hit=names.filter(function(n){var w=n.toLowerCase().replace(/\(.*?\)/g,"").trim();return w&&(t.indexOf(w)>=0||(w.split(" ").length>1&&t.indexOf(w.split(" ").pop())>=0));});
    if(hit.length){var c=el("div","r2chips");hit.forEach(function(n){c.appendChild(el("em",0,n));});box.appendChild(c);}
    var m=t.match(/(\d+)(?:\s*(?:-|–|to)\s*\d+)?\s*(?:minutes|minute|mins|min)\b/);
    if(m&&+m[1]>0&&+m[1]<=240){var b=el("button","r2t");b.type="button";timer(b,+m[1]);box.appendChild(b);}
  });
  var foot=el("div","r2foot"),tr=el("div","r2track"),fill=el("i"),go=cook.cloneNode(true);tr.appendChild(fill);foot.append(tr,go);s.appendChild(foot);
  function prog(){fill.style.width=steps.querySelectorAll("li.done").length/steps.children.length*100+"%";}
  prog();new MutationObserver(prog).observe(steps,{subtree:true,attributes:true,attributeFilter:["class"]});
}
function start(){var m=document.getElementById("modal");if(!m){setTimeout(start,300);return;}new MutationObserver(enhance).observe(m,{childList:true,subtree:true});enhance();}
new MutationObserver(function(_,o){if(document.getElementById("modal")){o.disconnect();start();}}).observe(document.documentElement,{childList:true,subtree:true});
if(document.getElementById("modal"))start();
})();
