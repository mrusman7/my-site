/* "Institute" tab: the professional recipes from the Kaartdijin Institute PDF, with their photos. */
(function(){
"use strict";
var RL=window.RL,R=RL.R,GM=window.GM,esc=RL.esc,T=RL.T,UI=RL.UI,S=window.STR;
S.en.nav_pro="KI Recipes";S.ur.nav_pro="KI Recipes";
S.en.inst_tag="KI Recipes";S.ur.inst_tag="KI Recipes";
RL.TABS.splice(2,0,["pro","🏅"]);
UI.pg="all";UI.pq="";
function list(){
  var q=UI.pq.toLowerCase().trim();
  return R.filter(function(r){
    return r.src==="inst"&&(UI.pg==="all"||r.g===UI.pg)&&(!q||(r.n+" "+r.i.map(function(x){return x[0]+" "+RL.uing(x[0]);}).join(" ")).toLowerCase().indexOf(q)>-1);
  }).sort(function(a,b){return a.p-b.p||a.id-b.id;});
}
function fill(){
  var g=RL.$("pgrid");if(!g)return;
  var l=list();
  RL.$("pcount").textContent=l.length+" recipes";
  g.innerHTML=l.map(function(r){
    return '<button class="pro-card" data-act="open" data-id="'+r.id+'">'+(r.img?'<img src="'+r.img+'" alt="" loading="lazy">':'<span class="pro-noimg">'+r.e+"</span>")+
      "<b>"+esc(r.n)+"</b><small>"+(r.o?"🌡️ "+esc(r.o):esc(RL.gname(r.g)))+"</small></button>";
  }).join("")||'<div class="empty">'+T("none")+"</div>";
}
RL.view.pro=function(){
  var groups=window.GORDER.filter(function(g){return R.some(function(r){return r.src==="inst"&&r.g===g;});});
  return '<div class="pro-head"><span>🏅 Professional Recipes</span><h2>KI Recipes</h2><p>Baking and Patisserie Course</p></div>'+
    '<div class="toolbar glass"><input class="search" data-in="pq" placeholder="'+T("search_ph")+'" aria-label="Search" value="'+esc(UI.pq)+'" autocomplete="off"><div class="chips">'+
    ["all"].concat(groups).map(function(g){return '<button class="chip'+(UI.pg===g?" on":"")+'" data-act="p-g" data-v="'+g+'">'+(g==="all"?T("all_g"):GM[g].e+" "+esc(RL.gname(g)))+"</button>";}).join("")+
    '</div></div><div class="count" id="pcount"></div><div class="pro-grid" id="pgrid"></div>';
};
RL.after.pro=fill;
RL.inp.pq=function(el){UI.pq=el.value;fill();};
RL.act["p-g"]=function(el){UI.pg=el.getAttribute("data-v");RL.render();};
var s=document.createElement("style");
s.textContent=".pro-head{text-align:center;color:#fff;border-radius:22px;padding:20px 12px;margin-bottom:14px;background:linear-gradient(135deg,#1e1b4b,#7c2d12)}.pro-head span{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#fde68a}.pro-head h2,.pro-head p{margin:4px 0;color:#fff}"+
".pro-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:12px}.pro-card{display:flex;flex-direction:column;text-align:left;border-radius:16px;overflow:hidden;background:var(--card);color:var(--ink);border:2px solid #d9770655;padding:0 0 10px}.pro-card img,.pro-noimg{width:100%;aspect-ratio:1/1;object-fit:cover}.pro-noimg{display:flex;align-items:center;justify-content:center;font-size:56px;background:#fde68a55}.pro-card b,.pro-card small{padding:6px 10px 0}.pro-card small{color:var(--mut)}"+
".rtop .rimg{width:54px;height:54px;object-fit:cover;border-radius:12px}.hero3d .himg{display:block;width:min(100%,360px);max-height:300px;object-fit:cover;border-radius:18px;margin:0 auto}"+
"@media(max-width:600px){.nav button .nl,.nav .clink span{font-size:9px}}";
document.head.appendChild(s);
})();
