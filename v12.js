/* v12: tap-box ingredient finder, games, compare, home shortcuts */
(function(){
"use strict";
var RL=window.RL,R=RL.R,esc=RL.esc,app=document.getElementById("app");
var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* [key,emoji,group,pattern]; first match wins, so specific names come first */
var T=[["Chicken powder","🧂","Spices",/chicken (powder|stock|cube)/],["Tikka masala","🌶️","Spices",/tikka masala/],["Butter cream","🧁","Other",/butter ?cream/],["Cream cheese","🧀","Dairy",/cream cheese|cheese cream/],["Condensed milk","🥫","Dairy",/condensed/],["Milk powder","🥛","Dairy",/(dry|powder(ed)?) milk|milk powder/],["Coconut","🥥","Baking",/coconut/],["Peanut","🥜","Baking",/peanut/],
["Chilli sauce","🌶️","Sauces",/(hot|chilli|sriracha|siracha|saracha|sarache) ?sauce|sriracha/],["Soy sauce","🍶","Sauces",/so(y|ya) sauce/],["Oyster sauce","🦪","Sauces",/oyster/],["Mustard","🟡","Sauces",/mustard/],["Mayonnaise","🥣","Sauces",/mayo/],["Ketchup","🍅","Sauces",/ketchup/],["Vinegar","🧴","Sauces",/vinegar/],["Lemon","🍋","Vegetables",/lemon/],["Honey","🍯","Baking",/honey/],
["Chicken","🍗","Meat",/chicken|wings|keema/],["Beef","🥩","Meat",/beef/],["Eggs","🥚","Dairy",/\begg/],["Butter","🧈","Dairy",/butter|margarine/],["Yogurt","🥛","Dairy",/yog(h)?urt/],["Cream","🍦","Dairy",/cream/],["Cheese","🧀","Dairy",/cheese|mozz|cheddar/],["Milk","🥛","Dairy",/\bmilk/],["Ghee","🫙","Dairy",/ghee/],
["Flour","🌾","Baking",/^(?!.*(corn|gram|rice)).*(flour|maida)/],["Corn flour","🌽","Baking",/corn ?flour|corn ?starch/],["Gram flour","🫘","Baking",/besan|gram flour/],["Sugar","🍬","Baking",/sugar|jaggery|gur/],["Chocolate","🍫","Baking",/chocolate/],["Cocoa","🍫","Baking",/coc(o|oa|a) powder|cocoa/],["Yeast","🍞","Baking",/yeast/],["Baking powder","🥄","Baking",/baking powder/],["Baking soda","🥄","Baking",/soda/],["Vanilla","🌼","Baking",/vanilla/],["Coffee","☕","Baking",/coffee/],["Bread","🍞","Baking",/bread|bun/],["Oil","🫗","Sauces",/\boil\b/],
["Garlic","🧄","Vegetables",/garlic/],["Ginger","🫚","Vegetables",/ginger/],["Onion","🧅","Vegetables",/onion/],["Tomato","🍅","Vegetables",/tomat/],["Capsicum","🫑","Vegetables",/capsicum|bell pepper/],["Carrot","🥕","Vegetables",/carrot/],["Cabbage","🥬","Vegetables",/cabbage/],["Cucumber","🥒","Vegetables",/cucumber/],["Potato","🥔","Vegetables",/potato/],["Apple","🍎","Vegetables",/apple/],["Green chilli","🌶️","Vegetables",/green chil/],["Coriander & mint","🌿","Vegetables",/fresh coriander|mint|parsley/],
["Black / white pepper","⚫","Spices",/(black|white) pepper/],["Red chilli","🌶️","Spices",/chil|paprika/],["Oregano & herbs","🌿","Spices",/oregano|thyme|rosemary|basil/],["Cumin & coriander","🟤","Spices",/cumin|zeera|coriander|dhan/],["Garam masala","🟫","Spices",/garam/]];
function keyOf(n){for(var i=0;i<T.length;i++)if(T[i][3].test(n))return T[i][0];return null;}
function needs(r){
  var out=[],seen={};
  r.i.forEach(function(x){
    if(/optional/i.test(x.join(" ")))return;
    x[0].toLowerCase().replace(/\(.*?\)/g,"").split("+").forEach(function(p){
      p=p.trim();if(!p||p==="#"||/\.$/.test(p)||/^(warm |cold )?(salt|water)$/.test(p))return;
      var alts=p.split(/\/|\bor\b/).map(function(a){return keyOf(a.trim());}).filter(Boolean),id=alts.join("|")||p;
      if(!seen[id]){seen[id]=1;out.push({a:alts,n:alts.length?alts.join(" / "):p});}
    });
  });
  return out;
}
var have=[],mine=true;
try{have=JSON.parse(localStorage.getItem("rl_have")||"[]");}catch(e){}
have=have.filter(function(k){return T.some(function(t){return t[0]===k;});});
function results(){
  if(!have.length)return '<p class="hint2">Tap what you have at home. Salt and water are assumed.</p>';
  var a=R.filter(function(r){return !mine||r.src==="mine";}).map(function(r){
    var n=needs(r),miss=n.filter(function(x){return !x.a.some(function(k){return have.indexOf(k)>-1;});});
    return {r:r,miss:miss,hit:n.length-miss.length,tot:n.length};
  }).filter(function(x){return x.hit;}).sort(function(a,b){return a.miss.length-b.miss.length||b.hit-a.hit;});
  var G=[["✅ You can make now",0,0],["🛒 Missing only 1–2 items",1,2],["📖 Other recipes using your ingredients",3,999]];
  return G.map(function(g){
    var l=a.filter(function(x){return x.miss.length>=g[1]&&x.miss.length<=g[2];});
    return "<h3>"+g[0]+" ("+l.length+")</h3>"+l.map(function(x){return '<button class="hv glass v6c" data-act="open" data-id="'+x.r.id+'"><span class="hv-e">'+x.r.e+'</span><span class="hv-b"><b>'+esc(x.r.n)+"</b><small>You have "+x.hit+" of "+x.tot+(x.miss.length?" · Need: "+esc(x.miss.map(function(m){return m.n;}).join(", ")):"")+"</small></span></button>";}).join("");
  }).join("");
}
function chip(k,attr,on){return '<button class="f-c'+(on?" on":"")+'" '+attr+'="'+esc(k[0])+'" aria-pressed="'+!!on+'">'+k[1]+" "+esc(k[0])+"</button>";}
RL.btab.have=function(){
  return '<div class="f-top"><button class="btn alt" data-f="src">'+(mine?"📓 My notebook · tap for all":"📚 All recipes · tap for notebook")+'</button><button class="btn alt" data-f="clear">Clear ('+have.length+')</button></div><input class="search" id="fq" placeholder="Search ingredient" aria-label="Search ingredient">'+
  ["Vegetables","Meat","Dairy","Spices","Sauces","Baking"].map(function(g){return '<div class="f-g"><h4>'+g+"</h4>"+T.filter(function(k){return k[2]===g;}).map(function(k){return chip(k,"data-k",have.indexOf(k[0])>-1);}).join("")+"</div>";}).join("")+'<div class="hvlist">'+results()+"</div>";
};
function party(emoji,n){if(calm)return;for(var i=0;i<n;i++){var s=document.createElement("span");s.textContent=emoji;s.style.cssText="position:fixed;z-index:100000;pointer-events:none;font-size:28px;top:-40px;left:"+Math.random()*90+"%";document.body.appendChild(s);s.animate([{transform:"none"},{transform:"translateY("+(innerHeight+80)+"px) rotate(360deg)"}],{duration:900+Math.random()*900}).onfinish=s.remove.bind(s);}}
/* games and compare share one dialog */
var box,g={};
function pick(a,n){return a.slice().sort(function(){return Math.random()-.5;}).slice(0,n);}
function show(h){
  if(!box){box=document.createElement("dialog");box.className="gm";document.body.appendChild(box);box.addEventListener("click",play);box.addEventListener("change",function(){g.a=+box.querySelector("#ca").value;g.b=+box.querySelector("#cb").value;compare();});}
  box.innerHTML='<button class="btn alt" data-g="x">✖ Close</button> <button class="btn alt" data-g="menu">🎮 Games</button>'+h;
  if(!box.open)box.showModal();
}
function menu(){show('<h2>Games</h2><button class="btn big" data-g="mem">🧠 Memory match</button><button class="btn big" data-g="miss">🔎 Missing ingredient</button><button class="btn big" data-g="oven">🔥 Oven master</button>');}
function memory(){
  var set=[],used={};
  pick(R.filter(function(r){return r.src==="mine";}),60).forEach(function(r){
    if(set.length>5)return;
    var k=needs(r).map(function(x){return x.a[0];}).filter(function(k){return k&&!used[k]&&set.every(function(s){return !has(s.r,k);});})[0];
    if(k&&Object.keys(used).every(function(u){return !has(r,u);})){used[k]=1;set.push({r:r,k:k});}
  });
  g={cards:pick([].concat.apply([],set.map(function(s,i){return [{p:i,t:s.r.e+" "+s.r.n},{p:i,t:"🧺 "+s.k}];})),12),open:[],done:0,moves:0};
  show('<h2>Memory match</h2><p>Match each recipe with its ingredient. Moves: <b id="mv">0</b></p><div class="mg">'+g.cards.map(function(c,i){return '<button class="mc" data-c="'+i+'"><span>❓</span></button>';}).join("")+"</div>");
}
function has(r,k){return needs(r).some(function(x){return x.a.indexOf(k)>-1;});}
function quiz(type){
  var q,right,opts,title;
  if(type==="miss"){
    q=pick(R.filter(function(r){return r.src==="mine"&&needs(r).length>3;}),1)[0];
    var n=needs(q),m=pick(n.filter(function(x){return x.a.length===1;}),1)[0];
    right=m.n;opts=pick(T.map(function(k){return k[0];}).filter(function(k){return !has(q,k);}),3);
    title="Which ingredient is missing?<br><small>"+esc(n.filter(function(x){return x!==m;}).map(function(x){return x.n;}).join(", "))+"</small>";
  }else{
    var ov=R.filter(function(r){return r.src==="mine"&&/°C/.test(r.o);});
    q=pick(ov,1)[0];right=q.o;
    opts=pick(ov.map(function(r){return r.o;}).filter(function(o,i,a){return o!==right&&a.indexOf(o)===i;}),3);
    title="Which oven or cooking setting is right?";
  }
  g={type:type,right:right,score:(g.type===type&&g.score)||0};
  show("<h2>"+q.e+" "+esc(q.n)+"</h2><p>"+title+"</p>"+pick(opts.concat(right),4).map(function(o){return '<button class="btn alt big" data-o="'+esc(o)+'">'+esc(o)+"</button>";}).join("")+"<p>Score: "+g.score+"</p>");
}
function compare(){
  var mineR=R.filter(function(r){return r.src==="mine";});
  g.a=g.a||mineR[0].id;g.b=g.b||mineR[1].id;
  function col(id,other){var r=R.find(function(x){return x.id===id;}),o=R.find(function(x){return x.id===other;});
    return '<div><h3>'+r.e+" "+esc(r.n)+"</h3><p>⏱ "+r.ti+" min<br>🌡 "+esc(r.o)+"</p>"+needs(r).map(function(x){var same=needs(o).some(function(y){return y.n===x.n;});return '<span class="f-c'+(same?" on":"")+'">'+esc(x.n)+"</span>";}).join("")+"</div>";}
  function sel(i,v){return '<select id="'+i+'" class="search" aria-label="Recipe">'+R.map(function(r){return '<option value="'+r.id+'"'+(r.id===v?" selected":"")+">"+esc(r.n)+"</option>";}).join("")+"</select>";}
  show('<h2>Compare</h2><p>Highlighted = in both.</p><div class="cg">'+sel("ca",g.a)+sel("cb",g.b)+col(g.a,g.b)+col(g.b,g.a)+"</div>");
}
function play(e){
  var t=e.target.closest("button");if(!t)return;var d=t.dataset;
  if(d.g==="x")return box.close();
  if(d.g){g={};return d.g==="mem"?memory():d.g==="menu"?menu():quiz(d.g);}
  if(d.o!==undefined){var ok=d.o===g.right;if(ok){g.score++;party("⭐",12);}t.textContent=(ok?"✅ ":"❌ ")+t.textContent;
    box.querySelectorAll("[data-o]").forEach(function(b){b.disabled=true;if(!ok&&b.dataset.o===g.right)b.textContent="✅ "+b.textContent;});
    var n=document.createElement("button");n.className="btn big";n.textContent="Next question";n.onclick=function(ev){ev.stopPropagation();quiz(g.type);};box.appendChild(n);return;}
  if(d.c!==undefined){
    var c=g.cards[d.c];if(g.open.length>1||t.classList.contains("up"))return;
    t.classList.add("up");t.firstChild.textContent=c.t;g.open.push({c:c,el:t});
    if(g.open.length<2)return;
    box.querySelector("#mv").textContent=++g.moves;
    var o=g.open,cur=g;
    if(o[0].c.p===o[1].c.p){g.open=[];if(++g.done===6)party("🎉",30);}
    else setTimeout(function(){o.forEach(function(x){x.el.classList.remove("up");x.el.firstChild.textContent="❓";});cur.open=[];},1100);
  }
}
function go(){RL.UI.view="basics";RL.UI.tab="have";RL.render();scrollTo(0,0);}
app.addEventListener("click",function(e){
  var t=e.target.closest(".f-c[data-k],.f-top [data-f],.hq [data-h]");if(!t)return;var d=t.dataset;
  if(d.h)return d.h==="find"?go():d.h==="cmp"?(g={},compare()):menu();
  if(d.k){var i=have.indexOf(d.k);if(i<0){have.push(d.k);party(t.textContent.split(" ")[0],3);}else have.splice(i,1);}
  if(d.f==="src")mine=!mine;
  if(d.f==="clear")have=[];
  try{localStorage.setItem("rl_have",JSON.stringify(have));}catch(x){}
  app.querySelectorAll(".f-c[data-k]").forEach(function(b){var on=have.indexOf(b.dataset.k)>-1;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);});
  app.querySelector('[data-f="clear"]').textContent="Clear ("+have.length+")";
  app.querySelector('[data-f="src"]').textContent=mine?"📓 My notebook · tap for all":"📚 All recipes · tap for notebook";
  app.querySelector(".hvlist").innerHTML=results();
});
app.addEventListener("input",function(e){if(e.target.id!=="fq")return;var q=e.target.value.toLowerCase();app.querySelectorAll(".f-c[data-k]").forEach(function(b){b.hidden=b.dataset.k.toLowerCase().indexOf(q)<0;});});
function home(){
  var h=app.querySelector(".hero");if(!h||app.querySelector(".hq"))return;
  var d=document.createElement("div");d.className="hq";
  d.innerHTML='<button class="btn big" data-h="find">🥕 What can I make</button><button class="btn big" data-h="game">🎮 Games</button><button class="btn big" data-h="cmp">⚖️ Compare</button>';
  h.after(d);
}
new MutationObserver(home).observe(app,{childList:true});home();
var s=document.createElement("style");
s.textContent=".hvlist .hv{animation:none!important;opacity:1!important}.hq,.f-top{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.hq .btn{flex:1 1 150px}.f-c{display:inline-block;margin:4px;padding:9px 12px;min-height:42px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-weight:700;transition:transform .15s}.f-c:active{transform:scale(.92)}.f-c.on{background:var(--teal);color:#fff;border-color:var(--teal)}.f-c[hidden]{display:none}.gm{width:min(620px,94vw);max-height:90vh;border:0;border-radius:18px;padding:16px;background:var(--bg);color:var(--ink)}.gm::backdrop{background:#0009}.gm>.big{display:flex;width:100%;margin:8px 0}.mg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;perspective:800px}.mc{min-height:82px;border-radius:12px;background:var(--teal);color:#fff;font-weight:700;font-size:13px;padding:4px;transition:transform .35s}.mc.up{background:var(--card);color:var(--ink);transform:rotateY(360deg)}.cg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cg>*{min-width:0;width:100%}";
document.head.appendChild(s);
})();
