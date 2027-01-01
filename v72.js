/* v72: calmer home page: one brand palette, clearer order. */
(function(){
var css=document.createElement("style");css.textContent=
"#app .v6brand .kg{display:none}"+
/* action grid: one hero button, the rest as quiet cards */
"#app .view>.hq{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}@media(min-width:800px){#app .view>.hq{grid-template-columns:repeat(5,1fr)}}"+
"#app .view>.hq>.btn{margin:0;min-height:72px;background:var(--card)!important;color:var(--ink)!important;border:1px solid var(--line)!important;border-bottom:4px solid #7a2b66!important;border-radius:18px;text-shadow:none;box-shadow:var(--sh)}"+
"#app .view>.hq>.btn.rk-open{grid-column:1/-1;border:0!important;color:#fff!important;background:linear-gradient(120deg,#5b1e4d,#b23a1c)!important;min-height:80px;font-size:18px}"+
/* chef tools: soft cards */
"#app .ctools h3{margin-bottom:10px}#app .ctools button{background:var(--card)!important;color:var(--ink);border:1px solid var(--line);text-shadow:none;box-shadow:var(--sh);min-height:104px}"+
"#app .ctools button i{width:54px;height:54px;line-height:54px;margin:0 auto 8px;border-radius:16px;background:linear-gradient(135deg,rgba(122,43,102,.16),rgba(178,58,28,.16))}"+
/* badges: quiet while locked, full colour when earned */
"#app .badges .bdg.off{background:var(--bg2);color:var(--ink);text-shadow:none;border:2px dashed color-mix(in srgb,var(--c1) 55%,transparent)}"+
"#app .badges .bdg.off small{color:var(--mut)}#app .badges .bdg.off i{animation:none;opacity:.85}"+
"#app .badges .bdg.off .bbar{background:var(--line)}#app .badges .bdg.off .bbar b{background:var(--c1)}"+
"#app .badges .bdg:not(.off){background:linear-gradient(135deg,#5b1e4d,#b23a1c)}"+
"@media(max-width:799px){#app .view>.hq>.btn:last-child{grid-column:1/-1}}"+
"#app .hero .btn:not(.ghost):not(.alt){background:linear-gradient(120deg,#5b1e4d,#b23a1c);color:#fff;border-color:transparent}"+
"#app .rodcard,#app .rod{background:linear-gradient(120deg,#b23a1c,#5b1e4d)!important}"+
"html[data-theme=dark]{--bg:#170f14;--bg2:#261a22;--card:#231820;--glass:rgba(40,27,36,.8);--ink:#f7eee9;--mut:#c3aeb8;--line:rgba(247,238,233,.14);--teal:#9bc77f;--teal2:#a9d38d;--pink:#ff8a66;--purple:#d79ac4;--tipbg:#1f2a1a;--mkbg:#3a2412;--fixbg:#33182b}"+
"html:not([data-theme=dark]){--bg:#fbf5ec;--bg2:#f4eadc;--ink:#2a1a24;--mut:#63505a;--line:rgba(74,25,66,.13);--amber:#e09f1f;--tipbg:#f0f6e8;--fixbg:#f6ebf3;--sh:0 8px 24px rgba(74,25,66,.10)}"+
"#app .view>.hq>.btn{border-bottom-color:#e09f1f!important}"+
"#app .brandfoot{margin-top:22px}";
document.head.appendChild(css);
function arrange(){
  var app=document.getElementById("app"),RL=window.RL;if(!app||!RL||RL.UI.view!=="home")return;
  var view=app.querySelector(":scope>.view");if(!view)return;
  var foot=view.querySelector(":scope>.brandfoot"),brand=app.querySelector(".v6brand"),hq=view.querySelector(":scope>.hq"),tools=view.querySelector(".ctools");
  if(hq&&tools&&hq.nextElementSibling!==tools)view.insertBefore(tools,hq.nextElementSibling);
  if(brand&&foot&&brand.nextElementSibling!==foot)view.insertBefore(brand,foot);
}
var q;function later(){clearTimeout(q);q=setTimeout(arrange,60);}
function start(){var a=document.getElementById("app");if(a)new MutationObserver(later).observe(a,{childList:true,subtree:true});later();setTimeout(arrange,1200);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
