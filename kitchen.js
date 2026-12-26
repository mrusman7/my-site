/* Links from the website to the 3D cooking game (chef.html) */
(function(){
"use strict";
var R=window.RL.R,URL3D=window.RL_3D_URL||"chef.html";
function go(id){if(window.RL_3D_URL)window.open(URL3D,"_blank");else location.href=URL3D+(id?"#r"+id:"");}
new MutationObserver(function(){
  var h=document.querySelector(".hq");if(h&&!h.querySelector(".rk-open"))h.insertAdjacentHTML("afterbegin",'<button class="btn big rk-open">🍳 <b>'+(window.RL.ST.lang==="ur"?"Chef Guru game se seekhein":"Learn with the Chef Guru game")+'</b></button>');
  var sh=document.querySelector(".sheet h2,.sheet h1");if(sh&&!document.querySelector(".sheet .rk-open")){var r=R.find(function(x){return x.n===sh.textContent.trim();});if(r)sh.closest(".sheet").insertAdjacentHTML("beforeend",'<button class="btn big qg rk-open" data-id="'+r.id+'">🎮 '+(window.RL.ST.lang==="ur"?"Game mein banayein":"Cook in the game")+'</button>');}
}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("click",function(e){var b=e.target.closest(".rk-open");if(b)go(b.dataset.id);},true);
window.RLkitchen3d=go;
})();
