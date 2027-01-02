/* v72: calmer home page: one brand palette, clearer order. */
(function(){
var css=document.createElement("style");css.textContent=
"#app .v6brand .kg{display:none}"+
/* action grid: one hero button, the rest as quiet cards */
"#app .view>.hq{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}@media(min-width:800px){#app .view>.hq{grid-template-columns:repeat(5,1fr)}}"+
"#app .view>.hq>.btn:not(.rk-open){margin:0;min-height:72px;background:var(--card)!important;color:var(--ink)!important;border:1px solid var(--line)!important;border-bottom:4px solid #7c3aed!important;border-radius:18px;text-shadow:none;box-shadow:var(--sh)}"+
"#app .view>.hq>.btn.rk-open{grid-column:1/-1;border:0!important;color:#fff!important;background:linear-gradient(120deg,#6d28d9,#be185d);min-height:80px;font-size:18px}"+
/* chef tools: soft cards */
"#app .ctools h3{margin-bottom:10px}#app .ctools button{background:var(--card)!important;color:var(--ink);border:1px solid var(--line);text-shadow:none;box-shadow:var(--sh);min-height:104px}"+
"#app .ctools button i{width:54px;height:54px;line-height:54px;margin:0 auto 8px;border-radius:16px;background:linear-gradient(135deg,rgba(124,58,237,.16),rgba(190,24,93,.16))}"+
/* badges: quiet while locked, full colour when earned */
"#app .badges .bdg.off{background:var(--bg2);color:var(--ink);text-shadow:none;border:2px dashed color-mix(in srgb,var(--c1) 55%,transparent)}"+
"#app .badges .bdg.off small{color:var(--mut)}#app .badges .bdg.off i{animation:none;opacity:.85}"+
"#app .badges .bdg.off .bbar{background:var(--line)}#app .badges .bdg.off .bbar b{background:var(--c1)}"+
"#app .badges .bdg:not(.off){background:linear-gradient(135deg,#6d28d9,#be185d)}"+
"@media(max-width:799px){#app .view>.hq>.btn:last-child{grid-column:1/-1}}"+
"#app .hero .btn:not(.ghost):not(.alt){background:linear-gradient(120deg,#6d28d9,#be185d);color:#fff;border-color:transparent}"+
"#app .rodcard,#app .rod{background:linear-gradient(120deg,#be185d,#6d28d9)}"+
"#app .brandfoot{margin-top:22px}"+
"#app .view>.myj{display:block;text-align:center;text-decoration:none;margin:0 0 12px;color:#fff;border:0;background:linear-gradient(120deg,#be185d,#6d28d9);font-size:18px}";
document.head.appendChild(css);
function arrange(){
  var app=document.getElementById("app"),RL=window.RL;if(!app||!RL||RL.UI.view!=="home")return;
  var view=app.querySelector(":scope>.view");if(!view)return;
  var foot=view.querySelector(":scope>.brandfoot"),brand=app.querySelector(".v6brand"),hq=view.querySelector(":scope>.hq"),tools=view.querySelector(".ctools");
  if(hq&&tools&&hq.nextElementSibling!==tools)view.insertBefore(tools,hq.nextElementSibling);
  if(hq&&!view.querySelector(".myj")){var j=document.createElement("a");j.className="btn big myj";j.href="gallery.html";j.textContent="📸 My Journey";view.insertBefore(j,hq);}
  if(brand&&foot&&brand.nextElementSibling!==foot)view.insertBefore(brand,foot);
}
var q;function later(){clearTimeout(q);q=setTimeout(arrange,60);}
function start(){var a=document.getElementById("app");if(a)new MutationObserver(later).observe(a,{childList:true,subtree:true});later();setTimeout(arrange,1200);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
