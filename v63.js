/* v63: all-different carousel colours, moving food pictures, recipe of the day, back-to-top. */
(function(){
var P=window.RPAL=["#d6336c","#e8590c","#2f9e44","#1c7ed6","#7048e8","#c92a2a","#0c8599","#ae3ec9","#b07800","#4263eb","#099268","#a61e4d","#5c940d","#8d5524"];
var css=document.createElement("style");css.textContent=
"@keyframes fwave{0%,100%{transform:translateY(0) scale(1) rotate(0)}25%{transform:translateY(-9px) scale(1.18) rotate(-7deg)}50%{transform:translateY(0) scale(.92) rotate(0)}75%{transform:translateY(5px) scale(1.08) rotate(7deg)}}"+
"@keyframes fzoom{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}"+
"@keyframes fin{from{opacity:0;translate:0 14px}to{opacity:1;translate:0 0}}"+
".it .e,.rc .emo,.gle,.act .ai,.rod .re,#list .rc i{display:inline-block;animation:fwave 2.4s ease-in-out infinite}"+
".it .e{animation-delay:calc(var(--i)*-.24s)}"+
".rc:nth-child(3n+2) .emo,#list .rc:nth-child(3n+2) i,.lvp:nth-child(3n+2) .gle{animation-delay:-.8s}.rc:nth-child(3n) .emo,#list .rc:nth-child(3n) i{animation-delay:-1.6s}"+
".rc .rimg{animation:fzoom 5s ease-in-out infinite}.rc .rtop{overflow:hidden}"+
"#app .rc,#app .act,#app .bdg{animation:fin .45s ease both}"+
".rod{display:flex;align-items:center;gap:14px;width:100%;margin:14px 0;padding:14px 16px;border-radius:22px;color:#fff;text-align:left;background:linear-gradient(120deg,#7048e8,#d6336c,#e8590c);background-size:200% 200%;animation:rodbg 8s ease infinite;box-shadow:0 10px 22px rgba(112,72,232,.3)}"+
"@keyframes rodbg{50%{background-position:100% 100%}}.rod .re{font-size:44px}.rod small{display:block;opacity:.9}.rod b{font-size:18px}"+
".totop{position:fixed;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:39;width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#5b1e4d,#b23a1c);color:#fff;font-size:20px;box-shadow:0 6px 14px rgba(0,0,0,.25);display:none}.totop.show{display:block}"+
"@media(prefers-reduced-motion:reduce){.it .e,.rc .emo,.gle,.act .ai,.rod,.rod .re,#list .rc i,.rc .rimg{animation:none!important}}";
document.head.appendChild(css);
function rod(){
  var RL=window.RL,v=document.getElementById("app");if(!RL||!v||RL.UI.view!=="home"||v.querySelector(".rod"))return;
  var list=window.RECIPES||[],d=new Date(),r=list[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%list.length],anchor=v.querySelector(".stage");
  if(!r)return;
  var b=document.createElement("button");b.type="button";b.className="rod";b.setAttribute("data-act","open");b.setAttribute("data-id",r.id);
  b.innerHTML='<span class="re">'+r.e+"</span><span><small>✨ Recipe of the day</small><b></b></span>";b.querySelector("b").textContent=r.n;
  var h=v.querySelector(".row");if(h)h.parentNode.insertBefore(b,h.nextSibling);else v.insertBefore(b,v.firstChild);
}
function start(){
  var v=document.getElementById("app");if(!v)return;
  new MutationObserver(function(){setTimeout(rod,0);}).observe(v,{childList:true});rod();setTimeout(rod,800);
  if(!document.getElementById("list")){var t=document.createElement("button");t.type="button";t.className="totop";t.setAttribute("aria-label","Back to top");t.textContent="↑";
    t.onclick=function(){scrollTo({top:0,behavior:"smooth"});};document.body.appendChild(t);
    addEventListener("scroll",function(){t.classList.toggle("show",scrollY>600);},{passive:true});}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
