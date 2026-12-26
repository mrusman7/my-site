/* v12: tap-box ingredient finder, games, compare, home shortcuts */
(function(){
"use strict";
function TR(en,ru){var l=window.RL.ST.lang;return l==="en"?en:l==="ur"?ru:en+" · "+ru;}
var RL=window.RL,R=RL.R,esc=RL.esc,app=document.getElementById("app");
var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* [key,emoji,group,pattern]; first match wins, so specific names come first */
var T=[["Chicken powder","🧂","Spices",/chicken (powder|stock|cube)/],["Tikka masala","🌶️","Spices",/tikka masala/],["Butter cream","🧁","Other",/butter ?cream/],["Cream cheese","🧀","Dairy",/cream cheese|cheese cream/],["Condensed milk","🥫","Dairy",/condensed/],["Milk powder","🥛","Dairy",/(dry|powder(ed)?) milk|milk powder/],["Coconut","🥥","Baking",/coconut/],["Peanut","🥜","Baking",/peanut/],
["Chilli sauce","🌶️","Sauces",/(hot|chilli|sriracha|siracha|saracha|sarache) ?sauce|sriracha/],["Soy sauce","🍶","Sauces",/so(y|ya) sauce/],["Oyster sauce","🦪","Sauces",/oyster/],["Mustard","🟡","Sauces",/mustard/],["Mayonnaise","🥣","Sauces",/mayo/],["Ketchup","🍅","Sauces",/ketchup/],["Vinegar","🧴","Sauces",/vinegar/],["Lemon","🍋","Vegetables",/lemon/],["Honey","🍯","Baking",/honey/],
["Chicken","🍗","Meat",/chicken|wings|keema/],["Beef","🥩","Meat",/beef(?! stock)/],["Eggs","🥚","Dairy",/\begg/],["Butter","🧈","Dairy",/butter|margarine/],["Yogurt","🥛","Dairy",/yog(h)?urt/],["Cream","🍦","Dairy",/cream/],["Cheese","🧀","Dairy",/cheese|mozz|cheddar/],["Milk","🥛","Dairy",/\bmilk/],["Ghee","🫙","Dairy",/ghee/],
["Flour","🌾","Baking",/^(?!.*(corn|gram|rice)).*(flour|maida)/],["Corn flour","🌽","Baking",/corn ?flour|corn ?starch/],["Gram flour","🫘","Baking",/besan|gram flour/],["Sugar","🍬","Baking",/sugar|jaggery|gur/],["Chocolate","🍫","Baking",/chocolate/],["Cocoa","🍫","Baking",/coc(o|oa|a) powder|cocoa/],["Yeast","🍞","Baking",/yeast/],["Baking powder","🥄","Baking",/baking powder/],["Baking soda","🥄","Baking",/soda/],["Vanilla","🌼","Baking",/vanilla/],["Coffee","☕","Baking",/coffee/],["Bread crumbs","🍞","Baking",/crumb/],["Bread","🍞","Baking",/bread|bun/],["Oil","🫗","Sauces",/\boil\b/],
["Garlic","🧄","Vegetables",/garlic/],["Ginger","🫚","Vegetables",/ginger/],["Onion","🧅","Vegetables",/onion/],["Tomato","🍅","Vegetables",/tomat/],["Capsicum","🫑","Vegetables",/capsicum|bell pepper/],["Carrot","🥕","Vegetables",/carrot/],["Cabbage","🥬","Vegetables",/cabbage/],["Cucumber","🥒","Vegetables",/cucumber/],["Potato","🥔","Vegetables",/potato/],["Apple","🍎","Vegetables",/\bapple/],["Green chilli","🌶️","Vegetables",/green chil/],["Coriander & mint","🌿","Vegetables",/fresh coriander|mint|parsley/],
["Black / white pepper","⚫","Spices",/(black|white) pepper/],["Red chilli","🌶️","Spices",/chil|paprika/],["Oregano & herbs","🌿","Spices",/oregano|thyme|rosemary|basil/],["Cumin & coriander","🟤","Spices",/cumin|zeera|coriander|dhan/],["Garam masala","🟫","Spices",/garam/]];
function keyOf(n){for(var i=0;i<T.length;i++)if(T[i][3].test(n))return T[i][0];return null;}
function needs(r,all){
  var out=[],seen={};
  r.i.forEach(function(x){
    if(!all&&/optional|garnish/i.test(x.join(" ")))return;
    x[0].toLowerCase().replace(/\(.*?\)/g,"").split("+").forEach(function(p){
      p=p.trim();if(!p||p==="#"||/\.$/.test(p)||(!all&&/^(warm |cold )?(salt|water)$/.test(p)))return;
      var alts=p.split(/\/|\bor\b/).map(function(a){return keyOf(a.trim());}).filter(Boolean),id=alts.join("|")||p;
      if(!seen[id]){seen[id]=1;out.push({a:alts,n:alts.length?alts.join(" / "):p});}
    });
  });
  return out;
}
var have=[],mine=true,shop=[];
try{shop=JSON.parse(localStorage.getItem("rl_shop2")||"[]");}catch(e){}
function saveShop(){try{localStorage.setItem("rl_shop2",JSON.stringify(shop));}catch(e){}}
try{have=JSON.parse(localStorage.getItem("rl_have")||"[]");}catch(e){}
have=have.filter(function(k){return T.some(function(t){return t[0]===k;});});
var pantry=true,q="";
try{pantry=localStorage.getItem("rl_pantry")!=="0";}catch(e){}
var BASIC=T.filter(function(k){return k[2]==="Spices";}).map(function(k){return k[0];}).concat("Oil");
function results(){
  if(!have.length)return '<p class="hint2">'+TR("Tap the ingredients you have.","Jo cheezein aap ke paas hain un par dabayein.")+"</p>";
  var a=R.filter(function(r){return !mine||r.src!=="new";}).map(function(r){
    var n=needs(r),used=[],miss=[];
    n.forEach(function(x){
      if(x.a.some(function(k){return have.indexOf(k)>-1;}))used.push(x);
      else if(!(pantry&&x.a.some(function(k){return BASIC.indexOf(k)>-1;})))miss.push(x);
    });
    return {r:r,used:used,miss:miss};
  }).filter(function(x){return x.used.some(function(u){return pantry?!u.a.every(function(k){return BASIC.indexOf(k)>-1;}):true;});})
   .sort(function(a,b){return a.miss.length-b.miss.length||b.used.length-a.used.length;});
  var G=[["✅ "+TR("You can make now","Abhi bana sakte hain"),0,0],["🛒 "+TR("Need only 1–3 more items","Sirf 1–3 cheezein aur chahiye"),1,3],["📖 "+TR("Need more shopping","Zyada cheezein chahiye"),4,999]];
  return G.map(function(g){
    var l=a.filter(function(x){return x.miss.length>=g[1]&&x.miss.length<=g[2];});
    var cards=l.map(function(x){return '<button class="hv glass v6c" data-act="open" data-id="'+x.r.id+'"><span class="hv-e">'+x.r.e+'</span><span class="hv-b"><b>'+esc(x.r.n)+"</b><small>"+TR("Uses","Istemaal")+": "+esc(x.used.map(function(u){return u.n;}).join(", "))+(x.miss.length?"<br>"+TR("Buy","Khareedein")+": "+esc(x.miss.map(function(m){return m.n;}).join(", ")):"")+"</small></span></button>"+(g[1]===1?'<button class="btn alt" data-shop="'+esc(x.miss.map(function(m){return m.n;}).join("|"))+'">🛒 '+TR("Add missing to list","Kami list mein daalein")+"</button>":"");}).join("");
    if(g[1]===4)return l.length?"<details><summary>"+g[0]+" ("+l.length+")</summary>"+cards+"</details>":"";
    return "<h3>"+g[0]+" ("+l.length+")</h3>"+cards;
  }).join("");
}
function chip(k,attr,on){return '<button class="f-c'+(on?" on":"")+'" '+attr+'="'+esc(k[0])+'" aria-pressed="'+!!on+'">'+k[1]+" "+esc(k[0])+"</button>";}
var GN={Vegetables:"Sabziyan",Meat:"Gosht",Dairy:"Doodh wali cheezein",Spices:"Masalay",Sauces:"Sauces aur tail",Baking:"Baking"};
function srcLabel(){return mine?"📓 "+TR("My notebook (tap for all)","Meri notebook (sab ke liye dabayein)"):"📚 "+TR("All recipes (tap for notebook)","Tamam recipes (notebook ke liye dabayein)");}
function panLabel(){return (pantry?"☑ ":"☐ ")+TR("I have basic spices and oil","Aam masalay aur tail mojood hain");}
function jump(){return "⬇ "+TR("See recipes","Recipes dekhein")+" ("+have.length+")";}
RL.btab.have=function(){
  return '<div class="f-top"><button class="btn alt" data-f="src">'+srcLabel()+'</button><button class="btn alt" data-f="pan" aria-pressed="'+pantry+'">'+panLabel()+'</button><button class="btn alt" data-f="clear">'+TR("Clear","Saaf karein")+'</button></div><input class="search" id="fq" placeholder="'+TR("Search ingredient","Cheez talash karein")+'" aria-label="Search ingredient">'+
  ["Vegetables","Meat","Dairy","Spices","Sauces","Baking"].map(function(g){return '<div class="f-g"><h4>'+TR(g,GN[g])+"</h4>"+T.filter(function(k){return k[2]===g;}).map(function(k){return chip(k,"data-k",have.indexOf(k[0])>-1);}).join("")+"</div>";}).join("")+'<button class="btn big f-jump" data-f="jump">'+jump()+'</button><div class="hvlist">'+results()+"</div>";
};
function party(emoji,n){if(calm)return;for(var i=0;i<n;i++){var s=document.createElement("span");s.textContent=emoji;s.style.cssText="position:fixed;z-index:100000;pointer-events:none;font-size:28px;top:-40px;left:"+Math.random()*90+"%";(document.querySelector("dialog[open]")||document.body).appendChild(s);s.animate([{transform:"none"},{transform:"translateY("+(innerHeight+80)+"px) rotate(360deg)"}],{duration:900+Math.random()*900}).onfinish=s.remove.bind(s);}}
/* games and compare share one dialog */
var box,g={};
function pick(a,n){return a.slice().sort(function(){return Math.random()-.5;}).slice(0,n);}
function show(h){
  if(!box){box=document.createElement("dialog");box.className="gm";document.body.appendChild(box);box.addEventListener("click",play);box.addEventListener("change",function(){if(!box.querySelector("#ca"))return;g.a=+box.querySelector("#ca").value;g.b=+box.querySelector("#cb").value;compare();});}
  box.innerHTML='<button class="btn alt" data-g="x">✖ '+TR("Close","Band karein")+'</button> <button class="btn alt" data-g="menu">🎮 '+TR("Games","Khel")+'</button>'+h;
  if(!box.open)box.showModal();
}
function menu(){show('<h2>'+TR("Games","Khel")+'</h2><button class="btn big qg" data-g="academy">🎓 Chef Academy · Virtual Kitchen</button><button class="btn big qg" data-g="quest">👨‍🍳 Chef Quest ⭐</button><button class="btn big qg" data-g="miss">🔎 '+TR("Missing ingredient","Kya cheez ghayab hai")+'</button><button class="btn big qg" data-g="oven">🔥 '+TR("Oven master","Oven ustaad")+'</button><button class="btn big qg" data-g="spin">🎡 '+TR("What should I cook today?","Aaj kya pakayein?")+'</button><button class="btn big qg" data-g="list">🛒 '+TR("Shopping list","Khareedari list")+'</button>');}
function memory(size){
  size=size||6;
  var set=[],used={};
  pick(R.filter(function(r){return r.src!=="new";}),60).forEach(function(r){
    if(set.length>=size)return;
    var k=needs(r).map(function(x){return x.a[0];}).filter(function(k){return k&&!used[k]&&set.every(function(s){return !has(s.r,k);});})[0];
    if(k&&Object.keys(used).every(function(u){return !has(r,u);})){used[k]=1;set.push({r:r,k:k});}
  });
  g={cards:pick([].concat.apply([],set.map(function(s,i){return [{p:i,t:s.r.e+" "+s.r.n},{p:i,t:"🧺 "+s.k}];})),set.length*2),size:size,pairs:set.length,open:[],done:0,moves:0};
  show('<h2>Memory match</h2><p>Level: <button class="btn alt" data-lv="4">'+TR("Easy","Aasaan")+'</button> <button class="btn alt" data-lv="6">'+TR("Medium","Darmiyana")+'</button> <button class="btn alt" data-lv="8">'+TR("Hard","Mushkil")+'</button></p><p>'+TR("Match each recipe with its ingredient. Moves:","Har recipe ko uski cheez se milayein. Chaalein:")+' <b id="mv">0</b></p><div class="mg">'+g.cards.map(function(c,i){return '<button class="mc" data-c="'+i+'"><span>❓</span></button>';}).join("")+"</div>");
}
function has(r,k){return needs(r).some(function(x){return x.a.indexOf(k)>-1;});}
function quiz(type){
  var q,right,opts,title;
  if(type==="miss"){
    q=pick(R.filter(function(r){return r.src!=="new"&&needs(r).length>3;}),1)[0];
    var n=needs(q),m=pick(n.filter(function(x){return x.a.length===1;}),1)[0];
    right=m.n;opts=pick(T.map(function(k){return k[0];}).filter(function(k){return !has(q,k);}),3);
    title=TR("Which ingredient is missing?","Kaunsi cheez ghayab hai?")+"<br><small>"+esc(n.filter(function(x){return x!==m;}).map(function(x){return x.n;}).join(", "))+"</small>";
  }else{
    var ov=R.filter(function(r){return r.src!=="new"&&/°C/.test(r.o);});
    q=pick(ov,1)[0];right=q.o;
    opts=pick(ov.map(function(r){return r.o;}).filter(function(o,i,a){return o!==right&&a.indexOf(o)===i;}),3);
    title=TR("Which oven or cooking setting is right?","Sahi oven setting kaunsi hai?");
  }
  g={type:type,right:right,score:(g.type===type&&g.score)||0};
  show("<h2>"+q.e+" "+esc(q.n)+"</h2><p>"+title+"</p>"+pick(opts.concat(right),4).map(function(o){return '<button class="btn alt big" data-o="'+esc(o)+'">'+esc(o)+"</button>";}).join("")+"<p>Score: "+g.score+" · Best: "+best(g.type)+"</p>");
}
function best(t){try{return +localStorage.getItem("rl_best_"+t)||0;}catch(x){return 0;}}
var wheel={deg:0,cat:"all",busy:false};
var SWEET=/cak|bis|des|swe/;
function spin(){
  var C=[["all",TR("Anything","Kuch bhi")],["mine",TR("My notebook","Meri notebook")],["sweet",TR("Sweet","Meetha")],["food",TR("Savoury","Namkeen")]];
  var pool=R.filter(function(r){var sw=SWEET.test(r.g);if(r.g==="sau")return false;return wheel.cat==="mine"?r.src!=="new":wheel.cat==="sweet"?sw:wheel.cat==="food"?!sw:true;});
  var l=pick(pool,8),n=l.length,step=360/n,col=["#be185d","#0f766e","#b45309","#6d28d9"];
  show('<h2 class="wc">🎡 '+TR("What should I cook today?","Aaj kya pakayein?")+'</h2><div class="wc">'+C.map(function(c){return '<button class="f-c'+(wheel.cat===c[0]?" on":"")+'" data-cat="'+c[0]+'">'+c[1]+"</button>";}).join("")+'</div><div class="ww"><i>▼</i><div class="wl" style="background:conic-gradient('+l.map(function(r,i){return col[i%4]+" "+i*step+"deg "+(i+1)*step+"deg";}).join(",")+')">'+l.map(function(r,i){return '<span style="transform:rotate('+((i+.5)*step)+'deg) translateY(-98px)">'+r.e+"</span>";}).join("")+'</div><button class="wb" data-spin="1">'+TR("SPIN","Ghumao")+'</button></div><div class="wc"><button class="btn alt" data-mute="1" aria-label="Sound">'+window.RLfun.label()+'</button></div><div id="wr" aria-live="polite" class="wc"></div>');
  wheel.list=l;wheel.busy=false;wheel.deg=0;
}
function roll(){
  if(wheel.busy)return;wheel.busy=true;
  var el=box.querySelector(".wl"),n=wheel.list.length,i=Math.floor(Math.random()*n),step=360/n,end=wheel.deg-(wheel.deg%360)+1440+360-(i+.5)*step,r=wheel.list[i];
  box.querySelector("#wr").innerHTML="";
  var done=function(){el.style.transform="rotate("+end+"deg)";wheel.deg=end;wheel.busy=false;if(!el.isConnected)return;
    box.querySelector("#wr").innerHTML='<button class="wres" data-open="'+r.id+'"><span>'+r.e+"</span><b>"+esc(r.n)+"</b><small>⏱ "+(r.ti||"—")+" min · "+TR("Tap to open recipe","Recipe kholne ke liye dabayein")+" →</small></button>";party(r.e,16);};
  if(calm)return done();
  el.animate([{transform:"rotate("+wheel.deg+"deg)"},{transform:"rotate("+end+"deg)"}],{duration:2700,easing:"cubic-bezier(.12,.7,.1,1)",fill:"forwards"}).onfinish=function(){done();this.cancel();};
  window.RLfun.storm(box);
}
window.RLkit={needs:needs,T:T,TR:TR,show:show,party:party};
function list(){
  show("<h2>🛒 "+TR("Shopping list","Khareedari list")+"</h2>"+(shop.length?shop.map(function(n,i){return '<button class="btn alt big" data-del="'+i+'">⬜ '+esc(n)+" — "+TR("tap when bought","khareed liya to dabayein")+"</button>";}).join("")+'<a class="btn big" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent("Shopping list:\n- "+shop.join("\n- "))+'">📲 '+TR("Send on WhatsApp","WhatsApp par bhejein")+'</a>':"<p>"+TR("Your list is empty. Add missing items from What can I make.","List khali hai. What can I make se cheezein daalein.")+"</p>"));
}
function compare(){
  var mineR=R.filter(function(r){return r.src!=="new";});
  g.a=g.a||mineR[0].id;g.b=g.b||mineR[1].id;
  function col(id,other){var r=R.find(function(x){return x.id===id;}),o=R.find(function(x){return x.id===other;});
    return '<div><h3>'+r.e+" "+esc(r.n)+"</h3><p>⏱ "+(r.ti||"—")+" min<br>🌡 "+esc(r.o)+"</p>"+needs(r,true).map(function(x){var same=needs(o,true).some(function(y){return y.n===x.n;});return '<span class="f-c'+(same?" on":"")+'">'+esc(x.n)+"</span>";}).join("")+"</div>";}
  function sel(i,v){return '<select id="'+i+'" class="search" aria-label="Recipe">'+R.map(function(r){return '<option value="'+r.id+'"'+(r.id===v?" selected":"")+">"+esc(r.n)+"</option>";}).join("")+"</select>";}
  show('<h2>Compare</h2><p>'+TR("Highlighted = in both.","Rang wali cheezein dono mein hain.")+'</p><div class="cg">'+sel("ca",g.a)+sel("cb",g.b)+col(g.a,g.b)+col(g.b,g.a)+"</div>");
}
function play(e){
  var t=e.target.closest("button");if(!t)return;var d=t.dataset;
  if(d.g==="x")return box.close();
  if(d.spin)return roll();
  if(d.cat){wheel.cat=d.cat;return spin();}
  if(d.open){box.close();var o=document.createElement("button");o.dataset.act="open";o.dataset.id=d.open;app.appendChild(o);o.click();o.remove();return;}
  if(d.g){g={};if(d.g==="spin")return spin();if(d.g==="quest")return window.RLquest();if(d.g==="academy")return window.RLacademy();if(d.g==="list")return list();return d.g==="mem"?memory():d.g==="menu"?menu():quiz(d.g);}
  if(d.del!==undefined){shop.splice(+d.del,1);saveShop();return list();}
  if(d.o!==undefined){var ok=d.o===g.right;if(ok){g.score++;party("⭐",12);try{localStorage.setItem("rl_best_"+g.type,Math.max(g.score,+localStorage.getItem("rl_best_"+g.type)||0));}catch(x){}}t.textContent=(ok?"✅ ":"❌ ")+t.textContent;
    box.querySelectorAll("[data-o]").forEach(function(b){b.disabled=true;if(!ok&&b.dataset.o===g.right)b.textContent="✅ "+b.textContent;});
    var n=document.createElement("button");n.className="btn big";n.textContent=TR("Next question","Agla sawal");n.onclick=function(ev){ev.stopPropagation();quiz(g.type);};box.appendChild(n);return;}
  if(d.lv)return memory(+d.lv);
  if(d.c!==undefined){
    var c=g.cards[d.c];if(g.open.length>1||t.classList.contains("up"))return;
    t.classList.add("up");t.firstChild.textContent=c.t;g.open.push({c:c,el:t});
    if(g.open.length<2)return;
    box.querySelector("#mv").textContent=++g.moves;
    var o=g.open,cur=g;
    if(o[0].c.p===o[1].c.p){g.open=[];if(++g.done===g.pairs)party("🎉",30);}
    else setTimeout(function(){o.forEach(function(x){x.el.classList.remove("up");x.el.firstChild.textContent="❓";});cur.open=[];},1100);
  }
}
new MutationObserver(function(){
  var h=document.querySelector(".sheet h2, .sheet h1");if(!h||document.querySelector(".sheet .wa"))return;
  var a=document.createElement("a");a.className="btn alt wa";a.target="_blank";a.rel="noopener";a.textContent="📲 "+TR("Share on WhatsApp","WhatsApp par share karein");
  a.href="https://wa.me/?text="+encodeURIComponent(h.textContent.trim()+" · Recipe Lab "+location.href.split("#")[0]+"#r"+RL.modalId);
  h.closest(".sheet").appendChild(a);
}).observe(document.body,{childList:true,subtree:true});
function go(){RL.UI.view="basics";RL.UI.tab="have";RL.render();scrollTo(0,0);}
app.addEventListener("click",function(e){
  var t=e.target.closest(".f-c[data-k],.f-top [data-f],.hq [data-h],[data-shop]");if(!t)return;var d=t.dataset;
  if(d.shop){d.shop.split("|").forEach(function(n){if(shop.indexOf(n)<0)shop.push(n);});saveShop();t.textContent="✅ "+TR("Added","Shamil ho gaya");return;}
  if(d.h)return d.h==="find"?go():d.h==="cmp"?(g={},compare()):menu();
  if(d.k){var i=have.indexOf(d.k);if(i<0){have.push(d.k);party(t.textContent.split(" ")[0],3);}else have.splice(i,1);}
  if(d.f==="jump")return app.querySelector(".hvlist").scrollIntoView({behavior:calm?"auto":"smooth"});
  if(d.f==="pan"){pantry=!pantry;try{localStorage.setItem("rl_pantry",pantry?"1":"0");}catch(x){}}
  if(d.f==="src")mine=!mine;
  if(d.f==="clear")have=[];
  try{localStorage.setItem("rl_have",JSON.stringify(have));}catch(x){}
  app.querySelectorAll(".f-c[data-k]").forEach(function(b){var on=have.indexOf(b.dataset.k)>-1;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);});
  app.querySelector('[data-f="src"]').textContent=srcLabel();
  var pb=app.querySelector('[data-f="pan"]');pb.textContent=panLabel();pb.setAttribute("aria-pressed",pantry);
  app.querySelector(".f-jump").textContent=jump();
  app.querySelector(".hvlist").innerHTML=results();
});
app.addEventListener("input",function(e){if(e.target.id!=="fq")return;var q=e.target.value.toLowerCase();app.querySelectorAll(".f-c[data-k]").forEach(function(b){b.hidden=b.dataset.k.toLowerCase().indexOf(q)<0;});});
function home(){
  var h=app.querySelector(".hero");if(!h||app.querySelector(".hq"))return;
  var d=document.createElement("div");d.className="hq";
  d.innerHTML='<button class="btn big" data-h="find">🥕 '+TR("What can I make","Kya banaun?")+'</button><button class="btn big" data-h="game">🎮 '+TR("Games","Khel")+'</button><button class="btn big" data-h="cmp">⚖️ '+TR("Compare","Muqabla")+'</button>';
  h.after(d);
}
new MutationObserver(home).observe(app,{childList:true});home();
var s=document.createElement("style");
s.textContent=".gm input,.gm select{color:var(--ink)!important;background:var(--card)!important;border:2px solid var(--teal)!important;border-radius:10px;padding:8px;font-weight:800}.gm option{color:var(--ink);background:var(--card)}.wc{text-align:center}.ww{position:relative;width:260px;height:260px;margin:18px auto}.ww>i{position:absolute;top:-14px;left:calc(50% - 12px);z-index:2;font-size:24px;font-style:normal;color:#f59e0b}.wl{position:absolute;inset:0;border-radius:50%;border:6px solid #f59e0b;box-shadow:0 10px 30px #0006}.wl span{position:absolute;left:calc(50% - 20px);top:calc(50% - 20px);width:28px;height:28px;font-size:28px;line-height:28px;text-align:center}.wb{position:absolute;left:88px;top:88px;width:84px;height:84px;border-radius:50%;background:#fff;color:#111;font-weight:900;border:5px solid #f59e0b}.wres{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;padding:16px;border-radius:18px;border:2px solid #f59e0b;background:var(--card);color:var(--ink)}.wres span{font-size:54px}.wres b{font-size:20px}.v6brand{display:block!important;padding:18px!important;border-radius:22px}.kh{display:flex;gap:14px;align-items:center}.kh img{flex:none}.kh h2{margin:0;font-size:22px}.kh p{margin:4px 0 0;color:var(--mut);font-size:14px}.kw{margin:12px 0 0}.kg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 10px}.ks{display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 4px;border-radius:14px;background:var(--card);border:1px solid var(--line)}.ks b{font-size:18px}.ks small{color:var(--mut);font-size:12px}.v6brand>.mini{width:100%;min-height:42px}.f-jump{position:sticky;bottom:80px;z-index:5;width:100%}.hvlist{scroll-margin-top:12px}.hvlist summary{font-weight:800;padding:12px 0;cursor:pointer}.hvlist .hv{animation:none!important;opacity:1!important}.hq,.f-top{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.hq .btn{flex:1 1 150px}.f-c{display:inline-block;margin:4px;padding:9px 12px;min-height:42px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-weight:700;transition:transform .15s}.f-c:active{transform:scale(.92)}.f-c.on{background:var(--teal);color:#fff;border-color:var(--teal)}.f-c[hidden]{display:none}.gm{width:min(620px,94vw);max-height:90vh;border:0;border-radius:18px;padding:16px;background:var(--bg);color:var(--ink)}.gm::backdrop{background:#0009}.gm>.big{display:flex;width:100%;margin:8px 0}.mg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;perspective:800px}.mc{min-height:82px;border-radius:12px;background:var(--teal);color:#fff;font-weight:700;font-size:13px;padding:4px;transition:transform .35s}.mc.up{background:var(--card);color:var(--ink);transform:rotateY(360deg)}.cg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cg>*{min-width:0;width:100%}";
document.head.appendChild(s);
})();
