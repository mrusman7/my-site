(function(){
"use strict";
var RL=window.RL,R=RL.R,UI=RL.UI,esc=RL.esc,$=RL.$;
var ALIAS={anda:"egg",anday:"egg",ande:"egg",maida:"flour","all purpose flour":"flour",doodh:"milk",makhan:"butter",cheeni:"sugar",chini:"sugar","caster sugar":"sugar",namak:"salt",murghi:"chicken",pyaz:"onion",tamatar:"tomato",aloo:"potato",aalu:"potato",lehsan:"garlic",lahsan:"garlic",adrak:"ginger",dahi:"yogurt",yoghurt:"yogurt",chawal:"rice",pani:"water",tel:"oil","cooking oil":"oil","vegetable oil":"oil","oil for frying":"oil","fresh cream":"cream",chilly:"chilli",mayonnaise:"mayo"};
var STAPLE={water:1,salt:1};
function one(w){if(/(ss|us)$/.test(w))return w;if(/ies$/.test(w))return w.slice(0,-3)+"y";if(/(oes|ches|shes)$/.test(w))return w.slice(0,-2);if(/leaves$/.test(w))return "leaf";return w.replace(/s$/,"");}
function canon(s){
  s=String(s).toLowerCase().replace(/\(.*?\)/g," ").replace(/[^a-z ]/g," ").replace(/\b(fresh|chopped|crushed|melted|softened|soft|warm|cold|sliced|boiled|cooked|boneless|ripe)\b/g," ").replace(/\s+/g," ").trim();
  s=ALIAS[s]||s.split(" ").map(one).join(" ");return ALIAS[s]||s;
}
/* does what the person typed (t) satisfy the recipe ingredient (n)? */
function fits(t,n){
  if(t===n)return true;
  if(t==="egg")return n==="egg yolk"||n==="egg white";
  if(t==="cheese")return / cheese$/.test(n)&&n!=="cream cheese";
  if(t==="chicken")return n==="chicken breast";
  if(t==="rice")return n==="basmati rice";
  return false;
}
function parse(v){return String(v||"").split(/[,\n،+]|\band\b|\baur\b/i).map(canon).filter(function(x){return x.length>1;});}
function match(toks,r){
  var seen={},tot=0,hit=0,miss=[],used={};
  r.i.forEach(function(x){
    var raw=x[0].replace(/\(.*?\)/g,"").trim();
    if(raw==="#"||/\.$/.test(raw)||/optional/i.test(x[1]))return;
    raw.split("+").forEach(function(part){
      var alts=part.split(/\/|\bor\b/i).map(canon).filter(Boolean),k=alts.join("|");
      if(!k||seen[k])return;seen[k]=1;
      var got=toks.filter(function(t){return alts.some(function(a){return fits(t,a);});});
      got.forEach(function(t){used[t]=1;});
      if(!got.length&&alts.every(function(a){return STAPLE[a];}))return;
      tot++;if(got.length)hit++;else miss.push(part.trim());
    });
  });
  return {r:r,hit:hit,tot:tot,miss:miss,n:Object.keys(used).length,p:tot?hit/tot:0,used:used};
}
window.RLmatch={canon:canon,match:match,parse:parse};
function haveHtml(){
  var toks=parse(UI.have);
  if(!toks.length)return '<div class="empty">'+RL.T("have_none")+"</div>";
  var all=R.map(function(r){return match(toks,r);}),res=all.filter(function(x){return x.n>0;});
  res.sort(function(a,b){return b.n-a.n||b.p-a.p||a.miss.length-b.miss.length;});
  var none=toks.filter(function(t){return !res.some(function(x){return x.used[t];});});
  var h=none.length?'<div class="empty">No recipe uses: '+esc(none.join(", "))+" (check spelling)</div>":"";
  return h+res.slice(0,20).map(function(x,i){
    return '<button class="hv glass v6c" style="animation-delay:'+i*40+'ms" data-act="open" data-id="'+x.r.id+'"><span class="hv-e">'+x.r.e+'</span><span class="hv-b"><b>'+esc(x.r.n)+"</b><small>"+x.n+"/"+toks.length+" of yours used · "+x.hit+"/"+x.tot+" ingredients · "+(x.miss.length?RL.T("have_miss")+": "+esc(x.miss.join(", ")):"✅ "+RL.T("have_all"))+'</small><i class="v6bar"><u style="width:'+Math.round(x.p*100)+'%"></u></i></span></button>';
  }).join("");
}
var ICON=[[/egg/,"🥚"],[/milk|cream|yogurt/,"🥛"],[/cheese/,"🧀"],[/butter|margarine/,"🧈"],[/flour|oat|bread|bun/,"🌾"],[/sugar|honey/,"🍬"],[/chocolate|cocoa/,"🍫"],[/chicken/,"🍗"],[/beef|mince/,"🥩"],[/tomato|ketchup/,"🍅"],[/onion/,"🧅"],[/garlic/,"🧄"],[/potato/,"🥔"],[/carrot/,"🥕"],[/chilli|sriracha/,"🌶️"],[/pepper|salt|powder|masala|cumin/,"🧂"],[/sauce|oil|vinegar/,"🫙"],[/apple|lemon|cherr|banana|raisin/,"🍋"],[/nut|almond|pistachio|seed/,"🥜"],[/rice|spaghetti/,"🍚"]];
function allIng(){var o={};R.forEach(function(r){r.i.forEach(function(x){var raw=x[0].replace(/\(.*?\)/g,"").trim();if(raw==="#"||/\.$/.test(raw))return;raw.split(/\+|\/|\bor\b/i).forEach(function(p){var c=canon(p);if(c.length>1&&c.split(" ").length<4)o[c]=1;});});});return Object.keys(o).sort();}
function chips(){var on=parse(UI.have);return allIng().map(function(c){var ic="🥣",i;for(i=0;i<ICON.length;i++)if(ICON[i][0].test(c)){ic=ICON[i][1];break;}return '<button class="mini v7q'+(on.indexOf(c)>=0?" on":"")+'" data-w="'+c+'">'+ic+" "+c+"</button>";}).join("");}
document.addEventListener("click",function(e){var b=e.target.closest(".v7q");if(!b)return;var i=document.querySelector('[data-in="have"]'),w=b.getAttribute("data-w"),l=String(i.value).split(",").map(function(x){return x.trim();}).filter(Boolean),k=l.map(canon).indexOf(canon(w));if(k<0)l.push(w);else l.splice(k,1);i.value=l.join(", ");RL.inp.have(i);});
RL.btab.have=function(){return '<p class="hint2">'+RL.T("have_p")+'</p><input class="search" data-in="have" placeholder="'+RL.T("have_ph")+'" value="'+esc(UI.have||"")+'" autocomplete="off"><p><button class="mini v8clear">✖ Clear all</button></p><div class="v8box" id="chips">'+chips()+'</div><div class="hvlist" id="havelist">'+haveHtml()+"</div>";};
RL.inp.have=function(el){UI.have=el.value;var e=$("havelist");if(e)e.innerHTML=haveHtml();var on=parse(UI.have);document.querySelectorAll(".v7q").forEach(function(b){b.classList.toggle("on",on.indexOf(b.getAttribute("data-w"))>=0);});};
document.addEventListener("click",function(e){if(!e.target.closest(".v8clear"))return;var i=document.querySelector('[data-in="have"]');i.value="";RL.inp.have(i);});
var cmp=RL.btab.cmp;
RL.btab.cmp=function(){
  var a=RL.byId(UI.cmpA||2)||R[0],b=RL.byId(UI.cmpB||3)||R[1]||R[0],k=function(r){return r.i.filter(function(x){return x[0]!=="#";}).map(function(x){return canon(x[0]);});};
  var A=k(a),B=k(b),all={},same=0,n;A.concat(B).forEach(function(x){all[x]=1;});
  for(n in all)if(A.indexOf(n)>=0&&B.indexOf(n)>=0)same++;
  var p=Math.round(same*100/(Object.keys(all).length||1));
  function card(r,c){return '<button class="v6card '+c+'" data-act="open" data-id="'+r.id+'"><span>'+r.e+"</span><b>"+esc(r.n)+"</b></button>";}
  return '<div class="v6vs">'+card(a,"l")+"<strong>"+p+"%<small>same</small></strong>"+card(b,"r")+"</div>"+cmp();
};
/* rewards */
function get(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var BADGE={1:"🥉 First Dish",5:"🥈 Home Cook",10:"🥇 Sous Chef",25:"🏆 Head Chef",50:"👑 Master Chef"};
var m=$("modal");
if(m)new MutationObserver(function(){
  var id=RL.modalId,box=m.firstElementChild;if(!id||!box||m.querySelector(".v6done"))return;
  var btn=document.createElement("button");btn.className="btn big v6done";
  var done=get("rl_done")||[];
  btn.textContent=done.indexOf(id)>=0?"✅ Completed":"🍽️ I made this recipe";
  btn.onclick=function(){
    done=get("rl_done")||[];if(done.indexOf(id)>=0)return;
    done.push(id);set("rl_done",done);btn.textContent="✅ Completed";
    RL.addXP(50);RL.confetti();RL.toast(BADGE[done.length]?"New badge: "+BADGE[done.length]:"🎉 Recipe completed! +50 XP");
  };
  box.appendChild(btn);
}).observe(m,{childList:true,subtree:true});
/* brand + personal strip on home */
var base=RL.render;
RL.render=function(){
  base.apply(RL,arguments);
  if(UI.view!=="home"&&RL.view[UI.view])return;
  var app=$("app"),name=get("rl_name")||"",done=(get("rl_done")||[]).length,d=document.createElement("div");
  var top="";for(var k in BADGE)if(done>=+k)top=BADGE[k];
  d.className="v6brand glass";
  var ur=RL.ST.lang==="ur",stat=function(v,l){return '<span class="ks"><b>'+v+'</b><small>'+l+'</small></span>';};
  d.innerHTML='<div class="kh"><img src="icons/logo.svg" alt="" width="68" height="68"><div><h2>Kaartdijin Institute</h2><p>Culinary Arts &amp; Professional Chef Course</p></div></div>'+(name?'<p class="kw">'+(ur?"Khush aamdeed":"Welcome")+', <b>'+esc(name)+'</b> '+top+'</p>':'')+'<div class="kg">'+stat("🔥 "+RL.ST.streak,ur?"Din lagataar":"Day streak")+stat("🍽️ "+done,ur?"Dishes banayi":"Dishes made")+stat("📚 "+RL.R.length,"Recipes")+'</div><button class="mini">'+(name?(ur?"Naam badlein":"Change name"):(ur?"Apna naam likhein":"Add your name"))+"</button>";
  d.querySelector("button").onclick=function(){
    var i=document.createElement("input");i.className="search";i.placeholder="Your name, then press Enter";
    i.onkeydown=function(e){if(e.key==="Enter"){set("rl_name",i.value.trim().slice(0,30));RL.render();}};
    this.replaceWith(i);i.focus();
  };
  app.insertBefore(d,app.firstChild);
};
var s=document.createElement("style");
s.textContent="@import url(https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&display=swap);.v8box{display:flex;flex-wrap:wrap;gap:6px;max-height:320px;overflow:auto;padding:8px;margin-bottom:14px;border:1px solid #8886;border-radius:16px}.v7q.on{background:#5a8a4a;color:#fff}.v6brand{display:flex;gap:16px;align-items:center;padding:16px;margin-bottom:16px;border-radius:20px}.v6brand h2{font:900 clamp(24px,6vw,40px) Cinzel,serif;margin:0}.stat{animation:v6f 4s ease-in-out infinite}.stat:nth-child(2){animation-delay:-1.3s}.stat:nth-child(3){animation-delay:-2.6s}@keyframes v6f{50%{transform:perspective(600px) rotateX(9deg) translateY(-8px)}}.v6c{animation:v6in .5s both}@keyframes v6in{from{opacity:0;transform:perspective(700px) rotateX(-60deg)}}.v6bar{display:block;height:6px;border-radius:9px;background:#8883}.v6bar u{display:block;height:100%;border-radius:9px;background:#5a8a4a}.v6vs{display:flex;gap:10px;align-items:center;justify-content:center;margin:12px 0;perspective:900px;text-align:center}.v6vs strong{font-size:28px}.v6vs small{display:block;font-size:13px}.v6card{flex:1;max-width:220px;padding:18px 8px;border:0;border-radius:20px;color:#fff;background:linear-gradient(135deg,#5b1e4d,#b23a1c);box-shadow:0 14px 24px #0005;transform:rotateY(18deg);animation:v6in .7s both}.v6card.r{transform:rotateY(-18deg)}.v6card span{display:block;font-size:52px}.v6done{display:block;margin:16px auto}@media(prefers-reduced-motion:reduce){.stat,.v6c,.v6card{animation:none}}";
document.head.appendChild(s);
RL.render();
})();
