/* Recipe Lab - extra tools: ingredient finder, compare, teacher list, weak-areas report, new strings */
(function(){
"use strict";
var RL=window.RL,R=RL.R,ST=RL.ST,UI=RL.UI,esc=RL.esc,T=RL.T,L=RL.L;
var add={
 en:{mm_step:"Step",mm_one:"One step at a time",mm_flow:"Flow view",mm_all_ings:"all the ingredients",mm_star:"Exam-critical",mm_soft:"Dashed ingredients: the notebook does not say exactly where they go, so this is the best place for them.",mm_knew:"I knew it",mm_forgot:"Forgot",
  bt_have:"What can I make?",bt_cmp:"Compare",bt_chk:"Confirm with teacher",
  have_p:"Type the ingredients you have, separated by commas (for example: egg, flour, butter).",have_ph:"egg, flour, butter, milk",have_none:"Type at least one ingredient.",have_nomatch:"No recipe matches yet.",have_miss:"Missing",have_all:"You have everything",
  cmp_p:"Pick two recipes to compare side by side.",cmp_ing:"Ingredient",cmp_row_g:"Group",cmp_row_lv:"Level",cmp_row_o:"Oven",cmp_row_y:"Yield",cmp_row_t:"Time",cmp_row_s:"Steps",
  chk_p:"These amounts or details from the notebook are unclear. Ask the teacher and note the answer in the recipe notes.",chk_none:"Nothing to confirm.",chk_q:"Sir Qadeer (bakery)",chk_m:"Mam Sadia (savoury)",
  weak_t:"Your weak areas",weak_p:"Based on your exam answers and the steps you marked Forgot. Practise these first.",weak_steps:"Recipes with steps you forgot",weak_go:"Practise",inst_btn:"Install Recipe Lab on this phone",inst_ios:"On iPhone: tap Share, then Add to Home Screen."},
 ur:{mm_step:"Step",mm_one:"Aik waqt mein aik step",mm_flow:"Flow dekhein",mm_all_ings:"saari cheezein",mm_star:"Exam ke liye zaroori",mm_soft:"Kati hui lakeer wali cheezein: notebook mein sahi jagah nahi likhi, is liye sab se munasib jagah dikhai gayi hai.",mm_knew:"Yaad tha",mm_forgot:"Bhool gaya",
  bt_have:"Kya ban sakta hai?",bt_cmp:"Muqabla",bt_chk:"Teacher se confirm",
  have_p:"Jo cheezein aap ke paas hain wo comma laga kar likhein (misal: egg, flour, butter).",have_ph:"egg, flour, butter, milk",have_none:"Kam az kam aik cheez likhein.",have_nomatch:"Abhi koi recipe match nahi hui.",have_miss:"Kam hai",have_all:"Aap ke paas sab kuch hai",
  cmp_p:"Do recipes chunein aur saath saath dekhein.",cmp_ing:"Cheez",cmp_row_g:"Group",cmp_row_lv:"Level",cmp_row_o:"Oven",cmp_row_y:"Miqdar",cmp_row_t:"Waqt",cmp_row_s:"Steps",
  chk_p:"Notebook ki ye miqdar ya baatein saaf nahi hain. Teacher se poochein aur jawab recipe ke notes mein likh lein.",chk_none:"Confirm karne ko kuch nahi.",chk_q:"Sir Qadeer (bakery)",chk_m:"Mam Sadia (savoury)",
  weak_t:"Aap ke kamzor hissay",weak_p:"Exam ke jawabon aur 'Bhool gaya' wale steps ki buniyad par. Pehle inhein practise karein.",weak_steps:"Wo recipes jinke steps bhool gaye",weak_go:"Practise",inst_btn:"Is phone par Recipe Lab install karein",inst_ios:"iPhone par: Share dabayein, phir Add to Home Screen."}
};
["en","ur"].forEach(function(l){for(var k in add[l])window.STR[l][k]=add[l][k];});
function cl(n){return String(n).replace(/\s*\(.*?\)\s*/g," ").replace(/\s+/g," ").trim();}
function sg(w){return w.replace(/ies$/,"y").replace(/(ch|sh|x|s)es$/,"$1").replace(/([^s])s$/,"$1");}
function nm(x){return String(x).toLowerCase().replace(/[^a-z ]/g," ").split(/\s+/).filter(Boolean).map(sg).join(" ");}
function ings(r){return r.i.filter(function(x){return x[0]!=="#";});}
var STAPLE=/^(water|salt|oil|pepper|black pepper)$/;

/* ---- what can I make ---- */
function haveHtml(){
  var toks=String(UI.have||"").split(/[,\n]/).map(nm).filter(function(x){return x.length>1;});
  if(!toks.length)return '<div class="empty">'+T("have_none")+"</div>";
  var res=[];
  R.forEach(function(r){
    var it=ings(r),seen={},tot=0,hit=0,miss=[];
    it.forEach(function(x){
      var n=nm(cl(x[0]));if(!n||seen[n])return;seen[n]=1;
      var ok=toks.some(function(t){return n.indexOf(t)>=0||t.indexOf(n)>=0;});
      if(STAPLE.test(n)){if(ok)hit++;tot++;return;}
      tot++;if(ok)hit++;else miss.push(cl(x[0]));
    });
    if(hit>0)res.push({r:r,p:hit/tot,miss:miss,hit:hit,tot:tot});
  });
  res.sort(function(a,b){return b.p-a.p||a.miss.length-b.miss.length;});
  if(!res.length)return '<div class="empty">'+T("have_nomatch")+"</div>";
  return res.slice(0,20).map(function(x){
    return '<button class="hv glass" data-act="open" data-id="'+x.r.id+'"><span class="hv-e">'+x.r.e+'</span><span class="hv-b"><b>'+esc(x.r.n)+'</b><small>'+Math.round(x.p*100)+"% · "+(x.miss.length?T("have_miss")+": "+esc(x.miss.slice(0,6).join(", "))+(x.miss.length>6?" …":""):T("have_all"))+"</small></span></button>";
  }).join("");
}
RL.inp.have=function(el){UI.have=el.value;var e=RL.$("havelist");if(e)e.innerHTML=haveHtml();};

/* ---- compare ---- */
function opts(sel){return R.map(function(r){return '<option value="'+r.id+'"'+(r.id===sel?" selected":"")+">"+RL.rno(r)+" "+esc(r.n)+"</option>";}).join("");}
function cmpHtml(){
  var a=RL.byId(UI.cmpA||2),b=RL.byId(UI.cmpB||3);
  var h='<p class="hint2">'+T("cmp_p")+'</p><div class="cmpsel"><select data-ch="cmpa">'+opts(a.id)+'</select><select data-ch="cmpb">'+opts(b.id)+"</select></div>";
  function row(k,x,y){return "<tr><th>"+T(k)+"</th><td>"+x+"</td><td>"+y+"</td></tr>";}
  h+='<div class="glass panel cmpw"><table class="cmpt"><tr><th></th><td><b>'+a.e+" "+esc(a.n)+"</b></td><td><b>"+b.e+" "+esc(b.n)+"</b></td></tr>";
  h+=row("cmp_row_g",esc(RL.gname(a.g)),esc(RL.gname(b.g)))+row("cmp_row_lv","L"+a.lv,"L"+b.lv)+row("cmp_row_o",esc(a.o),esc(b.o))+row("cmp_row_y",esc(a.y),esc(b.y))+row("cmp_row_t",esc(RL.timeText(a.ti)),esc(RL.timeText(b.ti)))+row("cmp_row_s",a.m.length,b.m.length);
  var keys=[],ma={},mb={};
  ings(a).forEach(function(x){var k=nm(cl(x[0]));if(!ma[k]){ma[k]=x;keys.push(k);}});
  ings(b).forEach(function(x){var k=nm(cl(x[0]));if(!mb[k]){mb[k]=x;if(!ma[k])keys.push(k);}});
  h+='<tr class="cmph"><th colspan="3">'+T("cmp_ing")+"</th></tr>";
  keys.forEach(function(k){
    var x=ma[k],y=mb[k],nmn=esc(cl((x||y)[0]));
    h+="<tr"+(x&&y?"":' class="one"')+"><th>"+nmn+"</th><td>"+(x?RL.qty(x[1]):"—")+"</td><td>"+(y?RL.qty(y[1]):"—")+"</td></tr>";
  });
  return h+"</table></div>";
}
RL.ch.cmpa=function(el){UI.cmpA=parseInt(el.value,10);RL.render();};
RL.ch.cmpb=function(el){UI.cmpB=parseInt(el.value,10);RL.render();};

/* ---- teacher list ---- */
function chkHtml(){
  var bake={bis:1,cak:1,bre:1},out={q:[],m:[]};
  R.forEach(function(r){
    var f=(r.fix||[]).filter(function(x){return /confirm/i.test(x);});
    if(f.length)out[bake[r.g]?"q":"m"].push({r:r,f:f});
  });
  function blk(t,arr){
    if(!arr.length)return "";
    return '<h3 class="sec">'+T(t)+"</h3>"+arr.map(function(x){
      return '<div class="chk glass"><button class="mini" data-act="open" data-id="'+x.r.id+'">'+x.r.e+" "+RL.rno(x.r)+" "+esc(x.r.n)+"</button>"+x.f.map(function(s){return "<p>"+esc(s.replace(/\s*CONFIRM.*$/i,"").replace(/^WAS:\s*/i,"Notebook: ").replace(/→\s*NOW:/,"→ now:"))+" <b>✔ ?</b></p>";}).join("")+"</div>";
    }).join("");
  }
  var h='<p class="hint2">'+T("chk_p")+"</p>"+blk("chk_q",out.q)+blk("chk_m",out.m);
  if(!out.q.length&&!out.m.length)h+='<div class="empty">'+T("chk_none")+"</div>";
  return h+'<div class="row"><button class="btn" data-act="print">🖨️ '+T("print")+"</button></div>";
}
RL.btab={have:function(){return '<p class="hint2">'+T("have_p")+'</p><input class="search" data-in="have" placeholder="'+T("have_ph")+'" value="'+esc(UI.have||"")+'" autocomplete="off"><div class="hvlist" id="havelist">'+haveHtml()+"</div>";},cmp:cmpHtml,chk:chkHtml};

/* ---- weak areas ---- */
RL.weakHtml=function(){
  var S=ST.exStat||{},rows=[],h="",k;
  function pick(key,label,btn){
    var o=S[key]||{},arr=[];
    for(k in o){if(o[k][1]>=3)arr.push([k,o[k][0]/o[k][1],o[k][1]]);}
    arr.sort(function(a,b){return a[1]-b[1];});
    arr.slice(0,2).forEach(function(a){if(a[1]<0.85)rows.push(btn(a[0],Math.round(a[1]*100),a[2]));});
  }
  pick("g","",function(g,p,n){return '<div class="wk"><span><b>'+esc(RL.gname(g))+"</b> · "+p+"% ("+n+')</span><button class="mini" data-act="weak-go" data-g="'+g+'">'+T("weak_go")+"</button></div>";});
  pick("lv","",function(lv,p,n){return '<div class="wk"><span><b>L'+lv+" "+esc(RL.lvname(+lv))+"</b> · "+p+"% ("+n+')</span><button class="mini" data-act="weak-go" data-lv="'+lv+'">'+T("weak_go")+"</button></div>";});
  var wr=[],mm=ST.mm||{};
  for(k in mm){var c=0,i;for(i in mm[k])if(mm[k][i]===0)c++;if(c){var r=RL.byId(+k);if(r)wr.push([r,c]);}}
  if(!rows.length&&!wr.length)return "";
  h='<div class="glass panel weak"><h3>🎯 '+T("weak_t")+"</h3><p class=\"hint2\">"+T("weak_p")+"</p>"+rows.join("");
  if(wr.length)h+="<h4>"+T("weak_steps")+'</h4><div class="chips2">'+wr.slice(0,12).map(function(x){return '<button class="mini" data-act="open" data-id="'+x[0].id+'">'+x[0].e+" "+esc(x[0].n)+" ("+x[1]+")</button>";}).join("")+"</div>";
  return h+"</div>";
};

/* ---- install as app (needs https hosting) + offline service worker ---- */
var deferred=null,hide=false;
try{hide=localStorage.getItem("rl_hide_install")==="1";}catch(e){}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;try{RL.render();}catch(x){}});
window.addEventListener("appinstalled",function(){deferred=null;hide=true;try{RL.render();}catch(x){}});
function standalone(){return (window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true;}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent||"");}
var baseRender=RL.render;
RL.render=function(){
  baseRender.apply(RL,arguments);
  if(hide||standalone()||location.protocol==="file:")return;
  var app=document.getElementById("app");if(!app||document.getElementById("installbar"))return;
  var msg=null;
  if(deferred)msg='<button class="btn" data-act="install">📲 '+T("inst_btn")+"</button>";
  else if(isIOS())msg="<span>"+T("inst_ios")+"</span>";
  if(!msg)return;
  var d=document.createElement("div");d.id="installbar";d.className="installbar glass";
  d.innerHTML=msg+'<button class="mini" data-act="install-x" aria-label="close">✕</button>';
  app.insertBefore(d,app.firstChild);
};
RL.act.install=function(){if(!deferred)return;deferred.prompt();if(deferred.userChoice)deferred.userChoice.then(function(){deferred=null;RL.render();});};
RL.act["install-x"]=function(){hide=true;try{localStorage.setItem("rl_hide_install","1");}catch(e){}var b=document.getElementById("installbar");if(b&&b.parentNode)b.parentNode.removeChild(b);};
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){
  window.addEventListener("load",function(){try{navigator.serviceWorker.register("sw.js");}catch(e){}});
}
})();
