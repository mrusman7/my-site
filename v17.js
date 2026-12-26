/* v17: cost calculator, order-the-steps game, text size, gentle animations. Separate file on purpose. */
(function(){
"use strict";
function TR(en,ru){var l=window.RL.ST.lang;return l==="en"?en:l==="ur"?ru:en+" · "+ru;}
var RL=window.RL,R=RL.R,esc=RL.esc,app=document.getElementById("app");
var calm=matchMedia("(prefers-reduced-motion:reduce)").matches,dlg;
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v===null?d:v;}catch(e){return d;}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
/* [label, pattern, Rs, unit, sourced] : unit kg = per 1000 g/ml, pc = per piece. First match wins. */
var P=[["Chicken powder",/chicken (powder|stock|cube)|tikka masala/,1600,"kg"],["Cream cheese",/cream cheese|cheese cream/,2400,"kg"],["Condensed milk",/condensed/,1100,"kg"],["Milk powder",/(dry|powder(ed)?) milk|milk powder/,2000,"kg"],["Butter cream",/butter ?cream/,1500,"kg"],["Coconut",/coconut/,1200,"kg"],["Sauces",/sauce|mayo|ketchup|mustard/,600,"kg"],["Vinegar, lemon",/vinegar|lemon/,300,"kg"],["Stock",/(beef|chicken) stock/,1600,"kg"],["Chicken (meat)",/chicken|wings|keema/,493,"kg",1],["Beef",/beef/,1200,"kg"],["Eggs",/\begg/,25,"pc",1],["Peanut butter",/peanut butter/,1500,"kg"],["Butter",/butter|margarine/,2200,"kg"],["Ghee / oil",/ghee|\boil\b/,575,"kg"],["Yogurt",/yog/,250,"kg"],["Cream",/cream/,1300,"kg"],["Cheese",/cheese|mozz|cheddar/,2000,"kg"],["Milk",/\bmilk/,210,"kg"],["Corn flour",/corn ?(flour|starch)/,400,"kg"],["Gram flour",/besan|gram flour/,320,"kg"],["Flour (maida)",/flour|maida/,158,"kg",1],["Sugar",/sugar|jaggery|gur/,135,"kg",1],["Cocoa",/coc(o|oa|a) powder|cocoa/,2500,"kg"],["Chocolate",/chocolate/,1800,"kg"],["Nuts, dry fruit",/almond|walnut|pista|raisin|peanut|seed/,2500,"kg"],["Honey",/honey/,1200,"kg"],["Vegetables, fruit",/onion|tomat|capsicum|carrot|cabbage|cucumber|potato|apple|green chil|bell pepper|mint|parsley|fresh cori|\bpeas?\b/,150,"kg"],["Garlic, ginger",/garlic|ginger/,600,"kg"],["Yeast, baking items",/yeast|baking|soda|eka|gelatin/,1000,"kg"],["Spices",/salt|pepper|chil|paprika|oregano|thyme|cumin|coriander|zeera|dhaniya|masala|haldi|vanilla|coffee|herb|basil|rosemary/,1500,"kg"]];
function num(q){q=String(q).replace(/(\d)?\s*½/,function(m,a){return (+a||0)+.5;}).replace(/(\d)?\s*¼/,function(m,a){return (+a||0)+.25;}).replace(/(\d)?\s*¾/,function(m,a){return (+a||0)+.75;}).replace(/(\d)?\s*⅓/,function(m,a){return (+a||0)+1/3;}).replace(/(?:(\d+)\s+)?(\d+)\/(\d+)/,function(m,w,a,b){return (+w||0)+a/b;});var m=q.match(/([\d.]+)(?:\s*(?:-|–|to)\s*([\d.]+))?/);return m?(m[2]?(+m[1]+ +m[2])/2:+m[1]):null;}
function grams(q){var n=num(q),s=String(q).toLowerCase();if(n===null)return null;
  if(/kg|lit(re|er)|\d\s*l\b/.test(s))return n*1000;if(/tbsp/.test(s))return n*15;if(/tsp/.test(s))return n*5;if(/cup/.test(s))return n*240;if(/pinch/.test(s))return n*.5;if(/drop/.test(s))return n*.05;if(/\d\s*(g|gm|gram|ml)/.test(s))return n;return null;}
var rates=get("rl_rates",{});
function rate(p){return rates[p[0]]!==undefined?rates[p[0]]:p[2];}
function calc(r){var lines=[],skip=[],sum=0;r.i.forEach(function(x){var n=x[0].toLowerCase();if(/^(warm |cold |chilled )?water/.test(n))return;
  var p=P.find(function(p){return p[1].test(n);}),q=p&&(p[3]==="pc"?num(x[1]):grams(x[1]));
  if(!p||q===null){skip.push(x[0]);return;}var c=p[3]==="pc"?q*rate(p):q*rate(p)/1000;sum+=c;lines.push({p:p,n:x[0],q:x[1],c:c});});return {lines:lines,skip:skip,sum:sum};}
function open(h){if(!dlg){dlg=document.createElement("dialog");dlg.className="gm";document.body.appendChild(dlg);}dlg.innerHTML='<button class="btn alt" data-z="x">✖ '+TR("Close","Band karein")+'</button>'+h;if(!dlg.open)dlg.showModal();return dlg;}
var st={id:null,pcs:12,extra:0,profit:30};
function money(n){return "Rs "+Math.round(n).toLocaleString("en-PK");}
function totals(){var c=calc(R.find(function(r){return r.id===st.id;})),cost=c.sum+(+st.extra||0),sale=cost*(1+(+st.profit||0)/100),n=Math.max(1,+st.pcs||1);
  dlg.querySelector("#ct").innerHTML="<h3>"+TR("Cost","Laagat")+": "+money(cost)+"</h3><p>"+TR("Per piece","Fi piece")+": <b>"+money(cost/n)+"</b><br>"+TR("Sale price per piece","Farokht qeemat fi piece")+": <b>"+money(sale/n)+"</b></p>"+(c.skip.length?"<p>⚠️ "+TR("Not counted","Shamil nahi")+": "+esc(c.skip.join(", "))+"</p>":"");}
function cost(id){
  st.id=id||st.id||R[0].id;var c=calc(R.find(function(r){return r.id===st.id;}));
  function field(k,l){return "<label>"+l+'<input class="search" type="number" min="0" inputmode="decimal" data-s="'+k+'" value="'+st[k]+'"></label>';}
  open('<h2>💰 '+TR("Recipe cost · Faisalabad","Recipe ki laagat · Faisalabad")+'</h2><p>'+TR("Starting rates, December 2026. ✔ = from a news or survey report, ≈ = estimate. Change any rate to what you pay.","December 2026 ke ibtidai rate. ✔ = khabar ya survey se, ≈ = andaza. Apne rate likh dein.")+'</p><select class="search" id="cr" aria-label="Recipe">'+R.map(function(r){return '<option value="'+r.id+'"'+(r.id===st.id?" selected":"")+">"+esc(r.n)+"</option>";}).join("")+"</select>"+field("pcs",TR("Pieces","Kitne piece"))+field("extra",TR("Packing + gas (Rs)","Packing + gas (Rs)").split(" · ")[0])+field("profit",TR("Profit %","Munafa %"))+'<div id="ct" aria-live="polite"></div><h4>'+TR("Rates (Rs per kg, eggs per piece)","Rate (Rs fi kilo, anda fi adad)")+'</h4>'+c.lines.map(function(l){return '<label class="rt"><span>'+(l.p[4]&&rates[l.p[0]]===undefined?"✔ ":"≈ ")+esc(l.n)+" <small>"+esc(l.q)+" · "+l.p[0]+'</small></span><input type="number" min="0" inputmode="decimal" data-r="'+l.p[0]+'" value="'+rate(l.p)+'"></label>';}).join(""));
  totals();
}
/* order the steps */
var og;
function order(){var r=R.filter(function(r){return r.src!=="new"&&r.m.filter(function(t){return !/^(Food safety|Bake at)/.test(t);}).length>3&&r.m.length<9;});r=r[Math.floor(Math.random()*r.length)];
  var s=(window.RL.ST.lang==="ur"&&r.u&&r.u.m&&r.u.m.length===r.m.length?r.u.m:r.m).filter(function(t){return !/^(Food safety|Bake at|Zaroori)|par .*bake karein/.test(t);});og={s:s,n:0};
  open("<h2>"+r.e+" "+esc(r.n)+"</h2><p>"+TR("Tap the steps in the right order","Steps ko sahi tarteeb se dabayein")+"</p>"+s.map(function(t,i){return {t:t,i:i};}).sort(function(){return Math.random()-.5;}).map(function(o){return '<button class="btn alt big" data-o="'+o.i+'">'+esc(o.t)+"</button>";}).join("")+'<p id="om" aria-live="polite"></p><button class="btn" data-z="order">'+TR("Another recipe","Doosri recipe")+'</button>');}
function party(e){if(calm)return;for(var i=0;i<18;i++){var s=document.createElement("span");s.textContent=e;s.style.cssText="position:fixed;z-index:100000;pointer-events:none;font-size:26px;top:-40px;left:"+Math.random()*90+"%";(dlg&&dlg.open?dlg:document.body).appendChild(s);s.animate([{translate:"0 0"},{translate:"0 "+(innerHeight+90)+"px",rotate:"360deg"}],{duration:900+Math.random()*900}).onfinish=s.remove.bind(s);}}
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-z],[data-o],.f-c[data-k]");if(!t)return;var d=t.dataset;
  if(d.k){if(!calm&&t.classList.contains("on"))drop(t);return;}
  if(d.z==="x")return dlg.close();if(d.z==="order")return order();if(d.z==="cost")return cost(+d.id||null);
  if(d.o!==undefined&&dlg&&dlg.contains(t)&&og){var ok=og.s[+d.o]===og.s[og.n];dlg.querySelector("#om").textContent=ok?"✅":"❌ "+TR("Try again","Dobara koshish karein");
    if(ok){t.textContent=(++og.n)+". "+t.textContent;t.disabled=true;if(og.n===og.s.length)party("🎉");}else if(!calm)t.animate([{translate:"-6px 0"},{translate:"6px 0"},{translate:"0 0"}],{duration:250});}
});
document.addEventListener("input",function(e){var d=e.target.dataset;if(!dlg||!dlg.contains(e.target))return;
  if(d.s){st[d.s]=e.target.value;totals();}if(d.r){if(e.target.value==="")delete rates[d.r];else rates[d.r]=Math.max(0,+e.target.value);set("rl_rates",rates);totals();}});
document.addEventListener("change",function(e){if(e.target.id==="cr")cost(+e.target.value);});
/* animations */
function drop(el){var b=el.getBoundingClientRect(),f=document.createElement("span"),bowl=document.createElement("span"),x=innerWidth/2-20,y=innerHeight-150;
  f.textContent=el.textContent.split(" ")[0];bowl.textContent="🥣";f.style.cssText=bowl.style.cssText="position:fixed;z-index:9999;pointer-events:none;font-size:34px;left:0;top:0";bowl.style.left=x+"px";bowl.style.top=y+"px";bowl.style.fontSize="52px";document.body.append(bowl,f);
  f.animate([{translate:b.x+"px "+b.y+"px"},{translate:(b.x+x)/2+"px "+(Math.min(b.y,y)-70)+"px",offset:.45},{translate:(x+8)+"px "+y+"px",scale:".4"}],{duration:380,easing:"ease-in",fill:"forwards"}).onfinish=function(){f.remove();bowl.animate([{scale:"1"},{scale:"1.25"},{scale:"1"}],{duration:220}).onfinish=bowl.remove.bind(bowl);};}
var io=!calm&&window.IntersectionObserver&&new IntersectionObserver(function(es){var n=0;es.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);x.target.animate([{translate:"0 12px",scale:".97"},{translate:"0 0",scale:"1"}],{duration:240,delay:Math.min(n++,6)*25,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"});});});
function dress(){
  if(io)app.querySelectorAll(".rc,.hv,.toccard,.f-g").forEach(function(c){if(!c.dataset.an){c.dataset.an=1;io.observe(c);}});
  var hq=app.querySelector(".hq");
  if(hq&&!hq.querySelector("[data-z]"))hq.insertAdjacentHTML("beforeend",'<button class="btn big" data-z="cost">💰 '+TR("Cost","Laagat")+'</button><button class="btn big" data-z="order">🔢 '+TR("Order the steps","Steps ki tarteeb")+'</button>');
}
new MutationObserver(dress).observe(app,{childList:true,subtree:true});
new MutationObserver(function(){var h=document.querySelector(".sheet h2,.sheet h1");if(!h||document.querySelector(".sheet [data-z]"))return;var r=R.find(function(r){return r.n===h.textContent.trim();});if(r)h.closest(".sheet").insertAdjacentHTML("beforeend",'<button class="btn alt" data-z="cost" data-id="'+r.id+'">💰 '+TR("Cost","Laagat")+'</button>');}).observe(document.body,{childList:true,subtree:true});
try{localStorage.removeItem("rl_zoom");}catch(e){}
var s=document.createElement("style");s.textContent="button{transition:scale .15s}button:active{scale:.96}:focus-visible{outline:3px solid #f59e0b!important;outline-offset:2px}.gm label{display:block;margin:8px 0;font-weight:700}.gm .rt{display:flex;gap:8px;align-items:center;justify-content:space-between}.rt input{width:90px;min-height:40px;font-size:16px}.gm>.big{white-space:normal;text-align:left}.zm{display:flex;gap:8px;align-items:center}";document.head.appendChild(s);
dress();
})();
