/* Recipe Lab 2 - core: state, language, progress, helpers, events */
(function(){
"use strict";
var RL=window.RL={act:{},inp:{},ch:{},view:{},after:{},keys:[]};
var R=RL.R=window.RECIPES, GM=RL.GM=window.GM, S=window.STR, URI=window.URI||[];
var byIdMap={};R.forEach(function(r){byIdMap[r.id]=r;});
RL.byId=function(id){return byIdMap[id]||null;};
RL.$=function(id){return document.getElementById(id);};
var esc=RL.esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});};
RL.slug=function(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");};
RL.DAY=86400000;
RL.INT=[0,1,3,7,14,30];
RL.LC={1:"#22c55e",2:"#14b8a6",3:"#3b82f6",4:"#8b5cf6",5:"#ec4899"};

/* ---------- storage ---------- */
var ST=RL.ST={lang:"en",theme:"",prog:{},xp:0,streak:0,last:"",best:0,qok:0,qbad:0,fok:0,fbad:0,notes:{},mm:{},exStat:{},exBest:0,exHist:[]};
try{var j=JSON.parse(localStorage.getItem("rlab2")||"{}");for(var k in j){if(Object.prototype.hasOwnProperty.call(j,k))ST[k]=j[k];}}catch(e){}
RL.save=function(){try{localStorage.setItem("rlab2",JSON.stringify(ST));}catch(e){}};
if(!ST.theme){ST.theme=(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light";}
if(["en","ur","both"].indexOf(ST.lang)<0)ST.lang="en";

RL.UI={view:"home",src:"all",g:"all",lv:0,q:"",ix:"num",bx:"ing",iq:"",prac:"fc",sc:{src:"all",g:"all",lv:0},only:0,gq:"",cv:{t:"vol",v:"1",u:"cup"},tab:"gloss"};

/* ---------- language ---------- */
RL.Tp=function(k){var l=ST.lang==="ur"?"ur":"en";var v=S[l][k];if(v===undefined)v=S.en[k];return v===undefined?k:v;};
RL.T=function(k){return esc(RL.Tp(k));};
RL.TT=function(k){var en=S.en[k]===undefined?k:S.en[k];var ur=S.ur[k]===undefined?en:S.ur[k];
  if(ST.lang==="en")return esc(en);if(ST.lang==="ur")return esc(ur);
  return esc(en)+(ur!==en?'<span class="u2">'+esc(ur)+"</span>":"");};
RL.L=function(en,ur){ur=ur||en;
  if(ST.lang==="en")return esc(en);if(ST.lang==="ur")return esc(ur);
  return esc(en)+(ur!==en?'<span class="u2">'+esc(ur)+"</span>":"");};
RL.pick=function(en,ur){return ST.lang==="ur"?(ur||en):en;};
RL.fill=function(str,map){var o=str;for(var k in map){if(Object.prototype.hasOwnProperty.call(map,k))o=o.split("{"+k+"}").join(map[k]);}return o;};

/* ---------- recipe text ---------- */
RL.steps=function(r){return r.m.map(function(s,i){return {en:s,ur:(r.u&&r.u.m&&r.u.m[i])||s};});};
RL.tip=function(r){return r.tip?{en:r.tip,ur:(r.u&&r.u.t)||r.tip}:null;};
RL.mist=function(r){return r.k?{en:r.k,ur:(r.u&&r.u.k)||r.k}:null;};
RL.uing=function(n){var l=" "+String(n).toLowerCase().replace(/[^a-z]+/g," ")+" ";for(var i=0;i<URI.length;i++){if(l.indexOf(" "+URI[i][0])>-1)return URI[i][1];}return "";};
RL.qty=function(q){
  var w=window.QWT?window.QWT(q):(window.QW&&window.QW[String(q).toLowerCase()]);
  if(ST.lang==="en"||!w)return esc(q);
  if(ST.lang==="ur")return esc(w);
  return esc(q)+'<span class="u2">'+esc(w)+"</span>";
};
RL.gname=function(g){var m=GM[g];return ST.lang==="ur"?m.ur:m.en;};
RL.rno=function(r){return "R"+(r.id<10?"00":(r.id<100?"0":""))+r.id;};
RL.lvname=function(n){return RL.Tp("lv"+n);};
RL.timeText=function(m){
  if(m>=720)return RL.fill(RL.Tp("t_overnight"),{});
  if(m>=120){var h=Math.round(m/60*10)/10;return RL.fill(RL.Tp("t_hours"),{n:h});}
  return RL.fill(RL.Tp("t_min"),{n:m});
};

/* scale a quantity text by factor f (keeps the style of the original) */
var FR=[[0,""],[0.25,"1/4"],[1/3,"1/3"],[0.5,"1/2"],[2/3,"2/3"],[0.75,"3/4"],[1,""]];
function fracFmt(v){
  var w=Math.floor(v+1e-9),f=v-w,best=0,i;
  for(i=1;i<FR.length;i++){if(Math.abs(FR[i][0]-f)<Math.abs(FR[best][0]-f))best=i;}
  if(best===FR.length-1){w+=1;best=0;}
  var s=FR[best][1];
  if(w===0&&!s)return "1/4";
  return (w?w:"")+(w&&s?" ":"")+s;
}
function numFmt(v,metric){
  if(metric){if(v>=100)return String(Math.round(v/5)*5);return String(Math.round(v*10)/10);}
  return fracFmt(v);
}
function parseTok(t){
  t=t.trim();var m=t.match(/^(\d+)\s+(\d+)\/(\d+)$/);if(m)return +m[1]+(+m[2])/(+m[3]);
  m=t.match(/^(\d+)\/(\d+)$/);if(m)return (+m[1])/(+m[2]);
  m=t.match(/^\d+(?:\.\d+)?$/);if(m)return parseFloat(t);return null;
}
RL.scaleQty=function(q,f){
  q=String(q);if(!f||f===1)return q;
  var m=q.match(/^([0-9][0-9.\/\s\-]*?)(\s*(?:[A-Za-z(].*)?)$/);if(!m)return q;
  var head=m[1].replace(/\s+$/,""),tail=m[2]||"";
  var metric=/^\s*(g|kg|ml|l)\b/i.test(tail);
  var parts=head.split(/\s*-\s*/),out=[],i;
  for(i=0;i<parts.length;i++){var v=parseTok(parts[i]);if(v===null)return q;out.push(numFmt(v*f,metric));}
  var res=out.join("-");
  tail=tail.replace(/\+\s*(\d+(?:\.\d+)?)(\s*g\b)/,function(a,n,u){return "+ "+numFmt(parseFloat(n)*f,true)+u;});
  tail=tail.replace(/about\s+(\d+)\b/,function(a,n){return "about "+Math.max(1,Math.round(parseFloat(n)*f));});
  return res+(tail?(/^[\s(]/.test(tail)?"":" ")+tail:"");
};
RL.rank=function(xp){
  var T=[[0,"Commis","Commis"],[100,"Cook","Cook"],[300,"Chef de Partie","Chef de Partie"],[700,"Sous Chef","Sous Chef"],[1500,"Head Chef","Head Chef"],[3000,"Executive Chef","Executive Chef"]],i=0,k;
  for(k=0;k<T.length;k++){if(xp>=T[k][0])i=k;}
  return {i:i,name:T[i][1],cur:T[i][0],next:T[i+1]?T[i+1][0]:null,nextName:T[i+1]?T[i+1][1]:""};
};
RL.tile=function(it,o){
  o=o||{};
  if(it[0]==="#")return '<div class="sub">'+esc(it[1])+"</div>";
  var u=RL.uing(it[0]);
  var photo='<img alt="" src="images/'+RL.slug(it[0])+'.jpg" onerror="this.remove()">';
  return '<div class="tile tilt'+(o.blur?" blur":"")+'"><div class="pic">'+window.ingredientIcon(it[0])+photo+"</div><b>"+esc(it[0])+"</b>"+
    (ST.lang!=="en"&&u?"<em>"+esc(u)+"</em>":"")+"<i>"+(o.input?o.input:RL.qty(o.f&&o.f!==1?RL.scaleQty(it[1],o.f):it[1]))+"</i></div>";
};

/* ---------- progress ---------- */
RL.box=function(id){var p=ST.prog[id];return p?p.b:0;};
RL.learned=function(id){return RL.box(id)>=3;};
RL.isDue=function(id){var p=ST.prog[id];return !p||p.d<=Date.now();};
RL.nLearned=function(list){var n=0;list.forEach(function(r){if(RL.learned(r.id))n++;});return n;};
RL.setBox=function(id,b,days){
  var p=ST.prog[id]||(ST.prog[id]={b:0,d:0});
  p.b=b;p.d=Date.now()+(days||0)*RL.DAY;
};
function dayStr(d){return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
RL.touch=function(){
  var t=dayStr(new Date());
  if(ST.last!==t){
    ST.streak=(ST.last===dayStr(new Date(Date.now()-RL.DAY)))?ST.streak+1:1;
    ST.last=t;if(ST.streak>ST.best)ST.best=ST.streak;
  }
};
RL.addXP=function(n){
  if(!n)return;
  var r0=RL.rank(ST.xp).i;RL.touch();ST.xp+=n;RL.save();
  var r1=RL.rank(ST.xp);if(r1.i>r0)setTimeout(function(){RL.toast("🎖️ "+RL.Tp("rank_up")+" "+r1.name+"!");RL.confetti();},400);
  var c=RL.$("xpchip");if(c)c.textContent="⭐ "+ST.xp;
  var s=RL.$("stchip");if(s)s.textContent="🔥 "+ST.streak;
  var f=document.createElement("div");f.className="xpfloat";f.textContent="+"+n+" XP";
  document.body.appendChild(f);setTimeout(function(){if(f.parentNode)f.parentNode.removeChild(f);},1300);
};
RL.toast=function(msg){
  var t=document.createElement("div");t.className="toast";t.textContent=msg;
  document.body.appendChild(t);setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t);},2600);
};
RL.confetti=function(){
  try{
    var c=document.createElement("canvas");
    var x=c.getContext&&c.getContext("2d");if(!x)return;
    c.className="confetti";c.width=window.innerWidth||800;c.height=window.innerHeight||600;
    document.body.appendChild(c);
    var cols=["#f59e0b","#14b8a6","#ec4899","#8b5cf6","#22c55e","#3b82f6"],ps=[],i;
    for(i=0;i<110;i++)ps.push({x:c.width/2,y:c.height*0.35,vx:(Math.random()-0.5)*14,vy:-Math.random()*13-3,s:5+Math.random()*6,c:cols[i%cols.length],r:Math.random()*6,vr:(Math.random()-0.5)*0.4});
    var t0=Date.now();
    (function frame(){
      var dt=Date.now()-t0;x.clearRect(0,0,c.width,c.height);
      ps.forEach(function(p){p.vy+=0.38;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-dt/2300);x.fillRect(-p.s/2,-p.s/3,p.s,p.s*0.6);x.restore();});
      if(dt<2300)requestAnimationFrame(frame);else if(c.parentNode)c.parentNode.removeChild(c);
    })();
  }catch(e){}
};
RL.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;};
RL.rand=function(a){return a[Math.floor(Math.random()*a.length)];};

/* ---------- shell ---------- */
var TABS=[["home","🏠"],["levels","🗺️"],["recipes","📖"],["index","🔖"],["practice","🎯"],["basics","🧪"]];
RL.TABS=TABS;
RL.renderTop=function(){
  document.documentElement.setAttribute("data-theme",ST.theme);
  var h='<div class="hwrap"><button class="logo" data-act="nav" data-v="home" aria-label="Home"><span class="lg3d">🍳</span><span class="lgt"><b>Recipe Lab</b><small class="mrpro">MR PRO ⚡</small></span></button>';
  h+='<div class="hctl"><div class="credit"><small>Recipes taught by</small><b>Sir Qadeer &amp; Mam Sadia</b></div><div class="seg" role="group" aria-label="Language">';
  [["en","English","EN"],["ur","Roman Urdu","RU"],["both",RL.Tp("both"),RL.Tp("both")]].forEach(function(x){
    h+='<button class="'+(ST.lang===x[0]?"on":"")+'" data-act="lang" data-v="'+x[0]+'" title="'+esc(x[1])+'"><span class="lf">'+esc(x[1])+'</span><span class="ls">'+esc(x[2])+"</span></button>";
  });
  h+='</div><button class="ibtn" data-act="theme" aria-label="Theme">'+(ST.theme==="dark"?"☀️":"🌙")+"</button>";
  h+='<span class="chip duo"><span id="stchip" title="Streak">🔥 '+ST.streak+'</span><span id="xpchip" title="XP">⭐ '+ST.xp+"</span></span></div></div>";
  h+='<nav class="nav" aria-label="Main">'+TABS.map(function(t){
    return '<button class="'+(RL.UI.view===t[0]?"on":"")+'" data-act="nav" data-v="'+t[0]+'"><span class="ni">'+t[1]+"</span><span class=\"nl\">"+RL.TT("nav_"+t[0])+"</span></button>";
  }).join("")+"</nav>";
  RL.$("top").innerHTML=h;
};
RL.render=function(){
  RL.renderTop();
  var f=RL.view[RL.UI.view]||RL.view.home;
  RL.$("app").innerHTML='<div class="view">'+f()+'<div class="brandfoot">'+RL.T("tag")+' · <span class="mrpro">MR PRO ⚡</span><br><small>Recipes taught by Sir Qadeer &amp; Mam Sadia · v3.0</small></div></div>';
  if(RL.after[RL.UI.view])RL.after[RL.UI.view]();
};
RL.go=function(v){
  if(v!=="practice")RL.UI.only=0;
  RL.UI.view=v;RL.closeModal();RL.render();
  try{window.scrollTo(0,0);}catch(e){}
};

/* ---------- modal ---------- */
RL.closeModal=function(){var m=RL.$("modal");if(!m)return;m.classList.add("hidden");m.innerHTML="";document.body.classList.remove("noscroll");RL.modalId=0;};

/* ---------- events ---------- */
document.addEventListener("click",function(e){
  var el=e.target.closest?e.target.closest("[data-act]"):null;if(!el)return;
  var f=RL.act[el.getAttribute("data-act")];if(f)f(el,e);
});
document.addEventListener("input",function(e){
  var el=e.target;var n=el.getAttribute&&el.getAttribute("data-in");if(n&&RL.inp[n])RL.inp[n](el,e);
});
document.addEventListener("change",function(e){
  var el=e.target;var n=el.getAttribute&&el.getAttribute("data-ch");if(n&&RL.ch[n])RL.ch[n](el,e);
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&RL.modalId){RL.closeModal();return;}
  var tag=(e.target&&e.target.tagName)||"";
  if(tag==="INPUT"||tag==="SELECT"||tag==="TEXTAREA")return;
  RL.keys.forEach(function(f){f(e);});
});

RL.act.nav=function(el){RL.go(el.getAttribute("data-v"));};
RL.act.lang=function(el){ST.lang=el.getAttribute("data-v");RL.save();RL.render();if(RL.modalId)RL.openRecipe(RL.modalId);};
RL.act.theme=function(){ST.theme=ST.theme==="dark"?"light":"dark";RL.save();RL.renderTop();};
RL.act.close=function(){RL.closeModal();};
RL.act.noop=function(){};

/* 3D tilt on any .tilt element */
var tiltEl=null,canTilt=!(window.matchMedia&&window.matchMedia("(hover: none)").matches);
document.addEventListener("mousemove",function(e){
  if(!canTilt)return;
  var t=e.target.closest?e.target.closest(".tilt"):null;
  if(tiltEl&&tiltEl!==t){tiltEl.style.transform="";tiltEl=null;}
  if(!t)return;
  var b=t.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-0.5,y=(e.clientY-b.top)/b.height-0.5;
  t.style.transform="perspective(800px) rotateX("+(-y*9).toFixed(2)+"deg) rotateY("+(x*11).toFixed(2)+"deg) translateZ(4px)";
  tiltEl=t;
});
document.addEventListener("mouseleave",function(){if(tiltEl){tiltEl.style.transform="";tiltEl=null;}});
})();
