/* v62: 5-tab bottom bar with More sheet, compact phone header, student badges, soft 3D cards. */
(function(){
var css=document.createElement("style");css.textContent=
".nav>.morebtn,.moresheet{display:none}"+
".badges{margin:18px 0;padding:16px;border-radius:22px;background:var(--card);border:1px solid var(--line)}.badges h3{margin-bottom:10px}"+
".bgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.bdg{text-align:center;padding:10px 6px;border-radius:18px;background:var(--bg2);font-size:12px;font-weight:700}"+
".bdg i{display:block;font-size:30px;font-style:normal}.bdg small{display:block;font-weight:500;color:var(--mut)}.bdg.off i{filter:grayscale(1);opacity:.4}"+
".act,.lvp,.rcard,.btn,.bdg,.badges{box-shadow:0 8px 18px rgba(60,20,80,.13),inset 0 -4px 8px rgba(60,20,80,.08),inset 0 3px 6px rgba(255,255,255,.35)}"+
"@media(max-width:600px){"+
".credit,#top .inst-bar{display:none!important}body.athome #top .inst-bar{display:block!important;padding:4px 8px;font-size:12px}"+
".nav>[data-v=pro],.nav>[data-v=index],.nav>[data-v=basics],.nav>.clink{display:none!important}"+
".nav>.morebtn{display:flex}"+
".moresheet.open{display:grid;gap:6px;position:fixed;right:8px;bottom:calc(66px + env(safe-area-inset-bottom));z-index:60;padding:10px;min-width:190px;border-radius:18px;background:var(--card);border:1px solid var(--line);box-shadow:var(--sh2)}"+
".moresheet button,.moresheet a{display:flex;gap:10px;align-items:center;min-height:44px;padding:6px 12px;border-radius:12px;font-weight:700;color:var(--ink);text-decoration:none}}";
document.head.appendChild(css);
var sheet=document.createElement("div");sheet.className="moresheet";document.body.appendChild(sheet);
function close(){sheet.classList.remove("open");}
function label(n,k){var e=n.querySelector('[data-v="'+k+'"] .nl');return e?e.textContent:k;}
function badges(){
  var RL=window.RL,v=document.querySelector("main")||document.getElementById("view");
  if(!v||RL.UI.view!=="home"||v.querySelector(".badges"))return;
  var P={};try{P=JSON.parse(localStorage.getItem("chefguru1"))||{};}catch(e){}
  var done=Object.keys(P.done||{}).length,S=RL.ST;
  var B=[["🍳","First dish",done,1],["👩‍🍳","5 dishes",done,5],["🏆","25 dishes",done,25],["🔥","3-day streak",S.streak||0,3],["⭐","100 XP",S.xp||0,100],["🎓","1000 XP",S.xp||0,1000]];
  var d=document.createElement("section");d.className="badges";
  d.innerHTML="<h3>🏅 My badges</h3><div class='bgrid'>"+B.map(function(b){return "<div class='bdg"+(b[2]<b[3]?" off":"")+"'><i>"+b[0]+"</i>"+b[1]+"<small>"+Math.min(b[2],b[3])+" / "+b[3]+"</small></div>";}).join("")+"</div>";
  v.insertBefore(d,v.querySelector(":scope>.brandfoot"));
}
function run(){
  var RL=window.RL,n=document.querySelector("#top .nav");if(!RL||!n)return;
  document.body.classList.toggle("athome",RL.UI.view==="home");
  if(!n.querySelector(".morebtn")){
    var b=document.createElement("button");b.type="button";b.className="morebtn"+(/^(pro|index|basics)$/.test(RL.UI.view)?" on":"");
    b.innerHTML='<span class="ni">☰</span><span class="nl">More</span>';
    b.onclick=function(e){e.stopPropagation();
      if(sheet.classList.contains("open"))return close();
      sheet.innerHTML="";
      [["pro","🏅"],["index","🔖"],["basics","🧪"]].forEach(function(x){var a=document.createElement("button");a.type="button";a.textContent=x[1]+" "+label(n,x[0]);a.onclick=function(){close();RL.go(x[0]);};sheet.appendChild(a);});
      var c=document.createElement("a");c.href="class.html";c.textContent="🎓 Class & Institute";sheet.appendChild(c);
      var g=document.createElement("a");g.href="chef.html";g.textContent="👨‍🍳 Chef Guru game";sheet.appendChild(g);
      sheet.classList.add("open");};
    n.appendChild(b);
  }
  badges();
}
document.addEventListener("click",close);
function start(){var t=document.getElementById("top");if(t)new MutationObserver(run).observe(t,{childList:true,subtree:true});
  var m=document.querySelector("main")||document.getElementById("view");if(m)new MutationObserver(function(){setTimeout(run,0);}).observe(m,{childList:true});run();setTimeout(run,800);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
