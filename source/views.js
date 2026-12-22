/* Recipe Lab 2 - views: home, levels, recipes, recipe sheet, index (front/back), basics */
(function(){
"use strict";
var RL=window.RL,R=RL.R,GM=RL.GM,ST=RL.ST,UI=RL.UI,esc=RL.esc,T=RL.T,TT=RL.TT,L=RL.L,GORDER=window.GORDER;
UI.ixt="front";

function ring(pct,size,col,label){
  var r=size/2-6,c=2*Math.PI*r,off=c*(1-pct/100),m=size/2;
  return '<svg class="pring" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+" "+size+'" aria-hidden="true"><circle cx="'+m+'" cy="'+m+'" r="'+r+'" class="pr-bg"/><circle cx="'+m+'" cy="'+m+'" r="'+r+'" class="pr-fg" style="stroke:'+col+";stroke-dasharray:"+c.toFixed(1)+";stroke-dashoffset:"+off.toFixed(1)+'" transform="rotate(-90 '+m+" "+m+')"/><text x="50%" y="50%" text-anchor="middle" dy=".35em" class="pr-t">'+label+"</text></svg>";
}
function dots(lv){var s="";for(var i=1;i<=5;i++)s+='<i class="'+(i<=lv?"on":"")+'" style="'+(i<=lv?"background:"+RL.LC[lv]:"")+'"></i>';return '<span class="ld" title="Level '+lv+'">'+s+"</span>";}
function pbar(p,c){return '<div class="pbar"><i style="width:'+p+"%;background:"+(c||"var(--teal)")+'"></i></div>';}

RL.levelStats=function(){
  var o=[],lv;
  for(lv=1;lv<=5;lv++){
    var list=R.filter(function(r){return r.lv===lv;});
    var n=RL.nLearned(list);
    o.push({lv:lv,list:list,n:n,total:list.length,pct:list.length?Math.round(n*100/list.length):0});
  }
  return o;
};

/* ================= HOME ================= */
RL.view.home=function(){
  var n=R.length,lc=RL.nLearned(R),pct=Math.round(lc*100/n);
  var due=R.filter(function(r){return RL.isDue(r.id);}).length;
  var ls=RL.levelStats(),cur=5,i;
  for(i=0;i<ls.length;i++){if(ls[i].pct<100){cur=ls[i].lv;break;}}
  var ringIds=[1,8,17,21,33,45,52,63,70,92];
  var h='<section class="hero"><div class="hero-t"><span class="badge">'+T("hero_badge")+'</span><h1>Recipe <span class="grad">Lab</span></h1><div class="byline">'+T("tag")+' · <span class="mrpro">MR PRO ⚡</span></div><p class="lead">'+T("hero_p")+"</p>";
  h+='<div class="row"><button class="btn big" data-act="nav" data-v="practice">🎯 '+T("start_practice")+'</button><button class="btn alt big" data-act="nav" data-v="recipes">📖 '+T("browse")+"</button></div>";
  h+='<div class="stats"><div class="stat glass tilt">'+ring(pct,74,"#14b8a6",pct+"%")+"<div><b>"+lc+" / "+n+"</b><small>"+T("learned")+"</small></div></div>";
  h+='<div class="stat glass tilt"><span class="sbig">🃏</span><div><b>'+due+"</b><small>"+T("cards_ready")+"</small></div></div>";
  h+='<div class="stat glass tilt"><span class="sbig">🔥</span><div><b>'+ST.streak+"</b><small>"+T("day_streak")+"</small></div></div></div></div>";
  h+='<div class="stage" aria-hidden="false"><div class="ringwrap"><div class="ring">'+ringIds.map(function(id,k){
    var r=RL.byId(id);
    return '<button class="it" style="--i:'+k+";--c:"+GM[r.g].c+'" data-act="open" data-id="'+r.id+'"><span class="e">'+r.e+"</span><b>"+esc(r.n)+"</b><small>"+RL.rno(r)+"</small></button>";
  }).join("")+'</div></div><div class="floor"></div></div></section>';
  h+=RL.homePanels();

  h+='<section><h2 class="sec">'+TT("today")+'</h2><div class="acts">';
  h+='<button class="act tilt" data-act="go-prac" data-p="fc" style="--c:#14b8a6"><span class="ai">🃏</span><b>'+T("act_fc")+"</b><small>"+RL.fill(RL.Tp("act_fc_s"),{n:due})+"</small></button>";
  h+='<button class="act tilt" data-act="go-prac" data-p="quiz" style="--c:#8b5cf6"><span class="ai">❓</span><b>'+T("act_quiz")+"</b><small>"+T("act_quiz_s")+"</small></button>";
  h+='<button class="act tilt" data-act="nav" data-v="levels" style="--c:#f59e0b"><span class="ai">🗺️</span><b>'+esc(RL.fill(RL.Tp("act_level"),{n:cur}))+"</b><small>"+esc(RL.lvname(cur))+"</small></button>";
  h+='<button class="act tilt" data-act="surprise" style="--c:#ec4899"><span class="ai">🎲</span><b>'+T("act_rand")+"</b><small>"+T("act_rand_s")+"</small></button></div></section>";

  h+='<section><h2 class="sec">'+TT("your_path")+'</h2><div class="lvstrip">'+ls.map(function(s){
    return '<button class="lvp tilt" data-act="nav" data-v="levels" style="--c:'+RL.LC[s.lv]+'"><span class="lvn">'+s.lv+"</span><b>"+esc(RL.lvname(s.lv))+"</b>"+pbar(s.pct,RL.LC[s.lv])+"<small>"+s.n+" / "+s.total+"</small></button>";
  }).join("")+"</div></section>";

  var mine=R.filter(function(r){return r.src==="mine";}),nw=R.filter(function(r){return r.src==="new";});
  function panel(list,key,col,ic){var l=RL.nLearned(list);return '<div class="panel glass"><h3>'+ic+" "+T(key)+" <span class=\"cnt\">"+list.length+"</span></h3>"+pbar(Math.round(l*100/list.length),col)+"<small>"+l+" / "+list.length+" "+T("learned")+"</small></div>";}
  h+='<section class="split2">'+panel(mine,"yours","#14b8a6","📓")+panel(nw,"newr","#ec4899","✨")+"</section>";

  h+='<section><h2 class="sec">'+TT("by_group")+'</h2><div class="ggrid">'+GORDER.map(function(g){
    var list=R.filter(function(r){return r.g===g;}),l=RL.nLearned(list);
    return '<button class="gt tilt" data-act="go-group" data-g="'+g+'" style="--c:'+GM[g].c+'"><span class="ge">'+GM[g].e+"</span><b>"+esc(RL.gname(g))+"</b><small>"+l+" / "+list.length+"</small></button>";
  }).join("")+"</div></section>";
  return h;
};
RL.act["go-prac"]=function(el){UI.prac=el.getAttribute("data-p");UI.only=0;RL.go("practice");};
RL.act["go-group"]=function(el){UI.g=el.getAttribute("data-g");UI.src="all";UI.lv=0;UI.q="";RL.go("recipes");};
RL.act.surprise=function(){RL.openRecipe(RL.rand(R).id);};

/* ================= LEVELS ================= */
RL.view.levels=function(){
  var ls=RL.levelStats();
  var h='<div class="ptitle"><h2>'+TT("levels_title")+"</h2><p>"+T("levels_p")+'</p></div><div class="path">';
  ls.forEach(function(s,i){
    var locked=s.lv>1&&ls[i-1].pct<50;
    h+='<article class="lvn '+(s.lv%2?"l":"r")+(locked?" locked":"")+'" style="--c:'+RL.LC[s.lv]+'"><div class="coin3d"><div class="coin"><span>'+(locked?"🔒":s.lv)+'</span></div></div><div class="lvbody glass"><h3>'+esc(RL.lvname(s.lv))+"</h3><p>"+T("lvd"+s.lv)+"</p>"+pbar(s.pct,RL.LC[s.lv])+"<small>"+s.n+" / "+s.total+" "+T("learned")+"</small>";
    if(locked)h+='<small class="lock">🔒 '+esc(RL.fill(RL.Tp("lock_hint"),{n:s.lv-1}))+"</small>";
    h+='<div class="chips2">'+s.list.map(function(r){
      return '<button class="mini'+(RL.learned(r.id)?" ok":"")+'" data-act="open" data-id="'+r.id+'" title="'+esc(r.n)+'">'+r.e+" "+RL.rno(r)+(RL.learned(r.id)?" ✔":"")+"</button>";
    }).join("")+"</div></div></article>";
  });
  return h+"</div>";
};

/* ================= RECIPES ================= */
function filtered(){
  var q=UI.q.toLowerCase().trim();
  return R.filter(function(r){
    if(UI.src!=="all"&&r.src!==UI.src)return false;
    if(UI.g!=="all"&&r.g!==UI.g)return false;
    if(UI.lv&&r.lv!==UI.lv)return false;
    if(q){
      var hay=(r.n+" "+RL.rno(r)+" "+GM[r.g].en+" "+r.i.map(function(x){return x[0]+" "+RL.uing(x[0]);}).join(" ")).toLowerCase();
      if(hay.indexOf(q)<0)return false;
    }
    return true;
  });
}
RL.view.recipes=function(){
  var h='<div class="toolbar glass"><input class="search" id="rq" data-in="rq" placeholder="'+T("search_ph")+'" value="'+esc(UI.q)+'" autocomplete="off">';
  h+='<div class="seg2">'+[["all","all_src"],["mine","yours"],["new","newr"]].map(function(x){return '<button class="'+(UI.src===x[0]?"on":"")+'" data-act="f-src" data-v="'+x[0]+'">'+T(x[1])+"</button>";}).join("")+"</div>";
  h+='<div class="chips">'+'<button class="chip'+(UI.g==="all"?" on":"")+'" data-act="f-g" data-v="all">'+T("all_g")+"</button>"+GORDER.map(function(g){
    return '<button class="chip'+(UI.g===g?" on":"")+'" data-act="f-g" data-v="'+g+'" style="--c:'+GM[g].c+'">'+GM[g].e+" "+esc(RL.gname(g))+"</button>";
  }).join("")+"</div>";
  h+='<div class="chips">'+'<button class="chip'+(!UI.lv?" on":"")+'" data-act="f-lv" data-v="0">'+T("all_lv")+"</button>"+[1,2,3,4,5].map(function(n){
    return '<button class="chip'+(UI.lv===n?" on":"")+'" data-act="f-lv" data-v="'+n+'" style="--c:'+RL.LC[n]+'">L'+n+" "+esc(RL.lvname(n))+"</button>";
  }).join("")+"</div></div>";
  h+='<div class="count" id="rcount"></div><div class="grid" id="rgrid"></div>';
  return h;
};
RL.fillGrid=function(){
  var list=filtered(),g=RL.$("rgrid"),c=RL.$("rcount");if(!g)return;
  if(c)c.textContent=RL.fill(RL.Tp("showing"),{n:list.length,t:R.length});
  if(!list.length){g.innerHTML='<div class="empty">'+T("none")+"</div>";return;}
  g.innerHTML=list.map(function(r){
    var gm=GM[r.g];
    return '<button class="rc tilt" data-act="open" data-id="'+r.id+'" style="--c:'+gm.c+'"><div class="rtop"><span class="emo">'+r.e+'</span><span class="rno">'+RL.rno(r)+'</span><span class="srct '+r.src+'"><span class="si">'+(r.src==="mine"?"📓":"✨")+'</span><span class="st"> '+(r.src==="mine"?T("yours"):T("newr"))+'</span></span></div><div class="rbd"><b>'+esc(r.n)+"</b><span>"+esc(RL.gname(r.g))+"</span><div class=\"rmeta\">"+dots(r.lv)+"<span>⏱ "+esc(RL.timeText(r.ti))+"</span></div></div>"+(RL.learned(r.id)?'<span class="okb">✔</span>':"")+"</button>";
  }).join("");
};
RL.after.recipes=function(){RL.fillGrid();};
RL.inp.rq=function(el){UI.q=el.value;RL.fillGrid();};
RL.act["f-src"]=function(el){UI.src=el.getAttribute("data-v");RL.render();};
RL.act["f-g"]=function(el){UI.g=el.getAttribute("data-v");RL.render();};
RL.act["f-lv"]=function(el){UI.lv=parseInt(el.getAttribute("data-v"),10)||0;RL.render();};

/* ================= RECIPE SHEET ================= */
function fixHtml(f){
  var m=f.match(/^WAS:\s*(.*?)\s*(?:→|->)\s*NOW:\s*(.*)$/);
  if(m)return '<div class="fx"><span class="was">'+esc(m[1])+'</span><span class="arr">→</span><span class="now">'+esc(m[2])+"</span></div>";
  var w=f.match(/^WAS:\s*(.*)$/);
  if(w)return '<div class="fx"><span class="was">'+esc(w[1])+"</span></div>";
  return '<div class="fx note">'+esc(f)+"</div>";
}
RL.openRecipe=function(id,keep){
  var r=RL.byId(id);if(!r)return;
  var m0=RL.$("modal"),st0=m0?m0.scrollTop:0;
  RL.modalId=id;
  var c=GM[r.g].c,lrn=RL.learned(id),h="";
  h+='<div class="sheet"><div class="sh-top" style="--c:'+c+'"><button class="x" data-act="close" aria-label="Close">✕</button><div class="hero3d"><span class="e3d">'+r.e+'</span></div><div class="sh-meta"><span class="rno">'+RL.rno(r)+"</span><h2>"+esc(r.n)+"</h2><p>"+esc(RL.gname(r.g))+" · ";
  h+=r.src==="mine"?esc(RL.fill(RL.Tp("src_page"),{p:r.p}))+(r.t?" · "+esc(r.t):""):T("src_new");
  h+='</p><div class="pills"><span class="pill">'+dots(r.lv)+" L"+r.lv+" "+esc(RL.lvname(r.lv))+'</span><span class="pill">⏱ '+esc(RL.timeText(r.ti))+'</span><span class="pill">🍽 '+esc(r.y)+'</span><span class="pill">🌡️ '+esc(r.o)+"</span></div></div></div>";
  h+='<div class="sh-body"><div class="row wrap tight"><button class="btn big" data-act="cook" data-id="'+id+'">👩‍🍳 '+T("cook_mode")+'</button><button class="btn alt" data-act="mm-jump">🧠 '+T("mm_title")+"</button></div>";
  h+='<h3>🧺 '+T("ingredients")+' <span class="cnt">'+r.i.filter(function(x){return x[0]!=="#";}).length+'</span></h3><div class="ing">'+r.i.map(function(x){return RL.tile(x);}).join("")+"</div>";
  h+="<h3>👩‍🍳 "+T("method")+'</h3><p class="hint2">'+T("tap_step")+'</p><ol class="steps">'+RL.steps(r).map(function(s,i){
    return '<li><button class="sn" data-act="stepdone" data-n="'+(i+1)+'" aria-label="Tick step '+(i+1)+'">'+(i+1)+"</button><div>"+L(s.en,s.ur)+"</div></li>";
  }).join("")+"</ol>";
  h+=RL.mindmap(r);
  h+='<div class="row"><button class="btn'+(lrn?" good":"")+'" data-act="learn" data-id="'+id+'">'+(lrn?"✔ "+T("learned_undo"):T("mark_learned"))+"</button></div>";
  h+="<h3>📝 "+T("notes_title")+'</h3><textarea class="notes" data-in="note" data-id="'+id+'" rows="3" placeholder="'+esc(RL.Tp("notes_ph"))+'">'+esc((ST.notes&&ST.notes[id])||"")+"</textarea>";
  h+="<h3>🎯 "+T("practice_this")+'</h3><div class="row wrap"><button class="btn alt" data-act="prac-this" data-p="fc" data-id="'+id+'">🃏 '+T("p_fc")+'</button><button class="btn alt" data-act="prac-this" data-p="quiz" data-id="'+id+'">❓ '+T("p_quiz")+'</button><button class="btn alt" data-act="prac-this" data-p="fill" data-id="'+id+'">✍️ '+T("p_fill")+'</button><button class="btn alt" data-act="prac-this" data-p="ord" data-id="'+id+'">🔢 '+T("p_ord")+"</button></div>";
  h+="</div></div>";
  var m=RL.$("modal");m.innerHTML=h;m.classList.remove("hidden");m.scrollTop=keep?st0:0;document.body.classList.add("noscroll");
};
RL.act.open=function(el){RL.openRecipe(parseInt(el.getAttribute("data-id"),10));};
RL.inp.note=function(el){ST.notes[el.getAttribute("data-id")]=el.value;RL.save();};
RL.act.stepdone=function(el){var li=el.parentNode,d=li.classList.toggle("done");el.textContent=d?"✓":el.getAttribute("data-n");};
RL.act.learn=function(el){
  var id=parseInt(el.getAttribute("data-id"),10);
  if(RL.learned(id)){RL.setBox(id,0,0);}else{RL.setBox(id,3,RL.INT[3]);RL.addXP(5);}
  RL.save();RL.openRecipe(id,true);
  if(UI.view==="recipes")RL.fillGrid();else if(UI.view!=="practice")RL.render();
};
var modalEl=document.getElementById("modal");
if(modalEl)modalEl.addEventListener("click",function(e){if(e.target===modalEl)RL.closeModal();});

/* ================= INDEX ================= */
function tocLine(r){
  return '<button class="tl" data-act="open" data-id="'+r.id+'"><span class="tn">'+RL.rno(r)+'</span><span class="te">'+r.e+'</span><span class="tt">'+esc(r.n)+'</span><span class="td"></span><span class="tp">'+(r.src==="mine"?"p."+esc(r.p):T("new_tag"))+"</span></button>";
}
function head(txt,c,n){return '<h3 class="ixh" style="--c:'+c+'">'+txt+(n!==undefined?' <span class="cnt">'+n+"</span>":"")+"</h3>";}
function byGroup(list){return GORDER.map(function(g){var l=list.filter(function(r){return r.g===g;});return l.length?head(GM[g].e+" "+esc(RL.gname(g)),GM[g].c,l.length)+'<div class="toc">'+l.map(tocLine).join("")+"</div>":"";}).join("");}
function frontIndex(){
  var h="",m=UI.ix;
  if(m==="num"){
    h+=head("📓 "+T("ix_mine")+" (R001-R044)","#14b8a6",44)+'<div class="toc">'+R.filter(function(r){return r.src==="mine";}).map(tocLine).join("")+"</div>";
    h+=head("✨ "+T("ix_new")+" (R045-R100)","#ec4899",56)+'<div class="toc">'+R.filter(function(r){return r.src==="new";}).map(tocLine).join("")+"</div>";
  }else if(m==="grp"){h+=byGroup(R);}
  else if(m==="lvl"){
    [1,2,3,4,5].forEach(function(n){var l=R.filter(function(r){return r.lv===n;});h+=head("L"+n+" · "+esc(RL.lvname(n)),RL.LC[n],l.length)+'<div class="toc">'+l.map(tocLine).join("")+"</div>";});
  }else if(m==="az"){
    var s=R.slice().sort(function(a,b){return a.n.toLowerCase()<b.n.toLowerCase()?-1:1;}),cur="";
    s.forEach(function(r){var ch=r.n.charAt(0).toUpperCase();if(ch!==cur){if(cur)h+="</div>";cur=ch;h+=head(ch,"#0d9488")+'<div class="toc">';}h+=tocLine(r);});
    if(cur)h+="</div>";
  }else{
    h+=head("📓 "+T("ix_mine"),"#14b8a6",44)+byGroup(R.filter(function(r){return r.src==="mine";}));
    h+=head("✨ "+T("ix_new"),"#ec4899",56)+byGroup(R.filter(function(r){return r.src==="new";}));
  }
  return h;
}
function normIng(n){
  n=String(n).toLowerCase().replace(/\(.*?\)/g,"").replace(/chillies/g,"chilli").replace(/[^a-z\- ]/g," ").replace(/\s+/g," ").trim();
  return n.replace(/ies$/,"y").replace(/oes$/,"o").replace(/([^s])s$/,"$1");
}
var ingCache=null;
function buildIng(){
  if(ingCache)return ingCache;
  var map={};
  R.forEach(function(r){r.i.forEach(function(it){
    if(it[0]==="#")return;
    var k=normIng(it[0]),e=map[k]||(map[k]={name:it[0],ids:[]});
    if(it[0].length<e.name.length)e.name=it[0];
    if(e.ids.indexOf(r.id)<0)e.ids.push(r.id);
  });});
  ingCache=Object.keys(map).map(function(k){return map[k];}).sort(function(a,b){return a.name.toLowerCase()<b.name.toLowerCase()?-1:1;});
  return ingCache;
}
RL.fillIng=function(){
  var el=RL.$("ilist");if(!el)return;
  var q=UI.iq.toLowerCase().trim(),arr=buildIng().filter(function(e){return !q||(e.name+" "+RL.uing(e.name)).toLowerCase().indexOf(q)>-1;});
  var cur="",h="";
  arr.forEach(function(e){
    var ch=e.name.charAt(0).toUpperCase();
    if(ch!==cur){cur=ch;h+='<h3 class="ixh" id="L-'+ch+'" style="--c:#0d9488">'+ch+"</h3>";}
    var u=RL.uing(e.name);
    h+='<div class="ie"><div class="iic">'+window.ingredientIcon(e.name)+'</div><div class="ib"><b>'+esc(e.name)+"</b>"+(ST.lang!=="en"&&u?"<em>"+esc(u)+"</em>":"")+'<span class="cnt">'+e.ids.length+'</span><div class="nums">'+e.ids.map(function(id){return '<button class="num" data-act="open" data-id="'+id+'">'+RL.rno(RL.byId(id))+"</button>";}).join("")+"</div></div></div>";
  });
  el.innerHTML=h||'<div class="empty">'+T("none")+"</div>";
  var lt=RL.$("ltrs");
  if(lt){var seen={};arr.forEach(function(e){seen[e.name.charAt(0).toUpperCase()]=1;});lt.innerHTML=Object.keys(seen).sort().map(function(c){return '<button class="chip" data-act="jump" data-l="'+c+'">'+c+"</button>";}).join("");}
};
RL.act.jump=function(el){var t=RL.$("L-"+el.getAttribute("data-l"));if(t&&t.scrollIntoView)t.scrollIntoView({behavior:"smooth",block:"start"});};
RL.inp.iq=function(el){UI.iq=el.value;RL.fillIng();};

function tempIndex(){
  var oven={},fry={},none=[];
  R.forEach(function(r){
    var p0=r.o.split(" · ")[0],m=p0.match(/(\d{2,3})(?:\s*-\s*(\d{2,3}))?\s*°C/);
    if(!m){none.push(r);return;}
    var lo=+m[1],hi=m[2]?+m[2]:lo,mid=Math.round((lo+hi)/2/10)*10,t=/fry/i.test(p0)?fry:oven;
    (t[mid]=t[mid]||[]).push(r);
  });
  var h="";
  Object.keys(oven).sort(function(a,b){return a-b;}).forEach(function(k){h+=head("🔥 "+k+"°C","#dc2626",oven[k].length)+'<div class="toc">'+oven[k].map(tocLine).join("")+"</div>";});
  Object.keys(fry).sort(function(a,b){return a-b;}).forEach(function(k){h+=head("🍳 "+T("fry_oil")+" "+k+"°C","#ea580c",fry[k].length)+'<div class="toc">'+fry[k].map(tocLine).join("")+"</div>";});
  h+=head("🥣 "+T("no_oven"),"#0d9488",none.length)+'<div class="toc">'+none.map(tocLine).join("")+"</div>";
  return h;
}
function timeIndex(){
  var B=[[20,"tb1"],[45,"tb2"],[90,"tb3"],[180,"tb4"],[99999,"tb5"]],h="",lo=0;
  B.forEach(function(b){
    var l=R.filter(function(r){return r.ti>lo&&r.ti<=b[0];}).sort(function(a,c){return a.ti-c.ti;});lo=b[0];
    if(l.length)h+=head("⏱ "+T(b[1]),"#8b5cf6",l.length)+'<div class="toc">'+l.map(function(r){return tocLine(r).replace('<span class="tp">','<span class="tp">'+esc(RL.timeText(r.ti))+" · ");}).join("")+"</div>";
  });
  return h;
}
function fixIndex(){
  var h='<p class="hint2">'+T("fix_intro")+"</p>";
  R.filter(function(r){return r.fix&&r.fix.length;}).forEach(function(r){
    h+='<div class="panel glass fixrow"><button class="tl" data-act="open" data-id="'+r.id+'"><span class="tn">'+RL.rno(r)+'</span><span class="te">'+r.e+'</span><span class="tt">'+esc(r.n)+'</span><span class="td"></span><span class="tp">p.'+esc(r.p)+"</span></button>"+r.fix.map(fixHtml).join("")+"</div>";
  });
  return h;
}
RL.view.index=function(){
  var h='<div class="ptitle"><h2>'+TT("index_title")+"</h2><p>"+T("index_p")+'</p></div><div class="seg2 big">'+[["front","ix_front"],["back","ix_back"]].map(function(x){return '<button class="'+(UI.ixt===x[0]?"on":"")+'" data-act="ix-tab" data-v="'+x[0]+'">'+T(x[1])+"</button>";}).join("")+"</div>";
  if(UI.ixt==="front"){
    h+='<div class="chips">'+[["num","ix_num"],["grp","ix_grp"],["lvl","ix_lvl"],["az","ix_az"],["src","ix_src"]].map(function(x){return '<button class="chip'+(UI.ix===x[0]?" on":"")+'" data-act="ix-mode" data-v="'+x[0]+'">'+T(x[1])+"</button>";}).join("")+"</div>";
    h+='<div class="glass toccard">'+frontIndex()+"</div>";
  }else{
    h+='<div class="chips">'+[["ing","bx_ing"],["tmp","bx_tmp"],["time","bx_time"],["fix","bx_fix"]].map(function(x){return '<button class="chip'+(UI.bx===x[0]?" on":"")+'" data-act="bx-mode" data-v="'+x[0]+'">'+T(x[1])+"</button>";}).join("")+"</div>";
    if(UI.bx==="ing")h+='<input class="search" data-in="iq" placeholder="'+T("search_ing")+'" value="'+esc(UI.iq)+'" autocomplete="off"><div class="chips" id="ltrs"></div><div class="glass toccard" id="ilist"></div>';
    else h+='<div class="glass toccard">'+(UI.bx==="tmp"?tempIndex():UI.bx==="time"?timeIndex():fixIndex())+"</div>";
  }
  return h;
};
RL.after.index=function(){if(UI.ixt==="back"&&UI.bx==="ing")RL.fillIng();};
RL.act["ix-tab"]=function(el){UI.ixt=el.getAttribute("data-v");RL.render();};
RL.act["ix-mode"]=function(el){UI.ix=el.getAttribute("data-v");RL.render();};
RL.act["bx-mode"]=function(el){UI.bx=el.getAttribute("data-v");RL.render();};

/* ================= BASICS (Part 0) ================= */
var VOL={"tsp":5,"tbsp":15,"cup":240,"ml":1,"fl oz":29.57,"litre":1000},WT={"g":1,"kg":1000,"oz":28.35,"lb":453.6};
function nf(x){return String(Math.round(x*100)/100);}
function convOut(){
  var cv=UI.cv,v=parseFloat(String(cv.v).replace(",","."));
  if(isNaN(v))return '<div class="empty">'+T("cv_enter")+"</div>";
  var rows=[];
  if(cv.t==="temp"){
    rows=cv.u==="C"?[["°F",nf(v*9/5+32)]]:[["°C",nf((v-32)*5/9)]];
  }else{
    var tbl=cv.t==="vol"?VOL:WT,base=v*tbl[cv.u];
    Object.keys(tbl).forEach(function(k){if(k!==cv.u)rows.push([k,nf(base/tbl[k])]);});
  }
  return '<div class="cvrows">'+rows.map(function(x){return '<div class="cvr tilt"><b>'+esc(x[1])+"</b><span>"+esc(x[0])+"</span></div>";}).join("")+"</div>";
}
function unitsFor(t){return t==="vol"?Object.keys(VOL):(t==="wt"?Object.keys(WT):["C","F"]);}
function glossHtml(){
  var q=UI.gq.toLowerCase().trim(),G=window.GLOSS||[];
  var arr=G.filter(function(g){return !q||(g.t+" "+g.tu+" "+g.d).toLowerCase().indexOf(q)>-1;});
  return arr.map(function(g){return '<div class="gl glass tilt"><span class="gle">'+g.e+"</span><div><b>"+L(g.t,g.tu)+"</b><p>"+L(g.d,g.du)+"</p></div></div>";}).join("")||'<div class="empty">'+T("none")+"</div>";
}
RL.fillGloss=function(){var e=RL.$("gllist");if(e)e.innerHTML=glossHtml();};
RL.inp.gq=function(el){UI.gq=el.value;RL.fillGloss();};
RL.view.basics=function(){
  var tabs=[["gloss","📚"],["conv","⚖️"],["oven","🌡️"],["safe","🛡️"],["tools","🍴"],["form","🧮"],["have","🥚"],["cmp","🆚"],["chk","📝"]];
  var h='<div class="ptitle"><h2>'+TT("basics_title")+"</h2><p>"+T("basics_p")+'</p></div><div class="chips">'+tabs.map(function(t){return '<button class="chip'+(UI.tab===t[0]?" on":"")+'" data-act="b-tab" data-v="'+t[0]+'">'+t[1]+" "+T("bt_"+t[0])+"</button>";}).join("")+"</div>";
  if(UI.tab==="gloss"){
    h+='<input class="search" data-in="gq" placeholder="'+T("search_term")+'" value="'+esc(UI.gq)+'" autocomplete="off"><div class="glgrid" id="gllist"></div>';
  }else if(UI.tab==="conv"){
    h+='<div class="glass panel"><div class="seg2">'+[["vol","cv_vol"],["wt","cv_wt"],["temp","cv_temp"]].map(function(x){return '<button class="'+(UI.cv.t===x[0]?"on":"")+'" data-act="cv-tab" data-v="'+x[0]+'">'+T(x[1])+"</button>";}).join("")+"</div>";
    h+='<div class="cvin"><input class="search" id="cvv" data-in="cvv" inputmode="decimal" value="'+esc(UI.cv.v)+'"><select data-ch="cvu">'+unitsFor(UI.cv.t).map(function(u){return '<option value="'+esc(u)+'"'+(UI.cv.u===u?" selected":"")+">"+esc(u)+"</option>";}).join("")+'</select></div><div id="cvout">'+convOut()+"</div></div>";
    h+='<h3 class="sec">'+T("cups_title")+'</h3><div class="glass panel"><table><tr><th>'+T("ing_col")+"</th><th>1 cup =</th></tr>"+(window.CUPS||[]).map(function(c){return "<tr><td>"+L(c.n,c.nu)+"</td><td>"+esc(c.g)+"</td></tr>";}).join("")+"</table></div>";
  }else if(UI.tab==="oven"){
    h+='<div class="glass panel"><table><tr><th>°C</th><th>°F</th><th>'+T("use_col")+"</th></tr>"+(window.OVEN||[]).map(function(o){return "<tr><td><b>"+o.c+"</b></td><td>"+o.f+"</td><td>"+L(o.d,o.du)+"</td></tr>";}).join("")+"</table></div>";
  }else if(UI.tab==="safe"){
    h+='<div class="glgrid">'+(window.SAFE||[]).map(function(s){return '<div class="gl glass tilt"><span class="gle">'+s.e+"</span><div><p>"+L(s.d,s.du)+"</p></div></div>";}).join("")+"</div>";
  }else if(UI.tab==="tools"){
    h+='<div class="glgrid">'+(window.TOOLS||[]).map(function(s){return '<div class="gl glass tilt"><span class="gle">'+s.e+"</span><div><b>"+L(s.t,s.tu)+"</b><p>"+L(s.d,s.du)+"</p></div></div>";}).join("")+"</div>";
  }else if(RL.btab&&RL.btab[UI.tab]){
    h+=RL.btab[UI.tab]();
  }else{
    h+='<h3 class="sec">🧮 '+T("formulas")+'</h3><div class="flist">'+(window.FORM||[]).map(function(f,i){return '<div class="frow glass"><span class="fn">'+(i+1)+'</span><div><b>'+L(f.n,f.nu)+'</b><p>'+L(f.r,f.ru)+'</p><small>'+T("f_used")+': '+esc(f.use)+'</small></div></div>';}).join("")+"</div>";
    h+='<h3 class="sec">🔑 '+T("tricks")+'</h3><div class="flist">'+(window.TRICKS||[]).map(function(f,i){return '<div class="frow glass"><span class="fn">'+(i+1)+'</span><div><b>'+esc(f.k)+'</b><p>'+L(f.d,f.du)+'</p></div></div>';}).join("")+"</div>";
    h+='<div class="row"><button class="btn" data-act="print">🖨️ '+T("print")+"</button></div>";
  }
  h+=RL.backupHtml();
  h+='<div class="row foot"><button class="btn alt sm" data-act="reset">♻️ '+T("reset")+"</button></div>";
  return h;
};
RL.after.basics=function(){if(UI.tab==="gloss")RL.fillGloss();};
RL.act["b-tab"]=function(el){UI.tab=el.getAttribute("data-v");RL.render();};
RL.act["cv-tab"]=function(el){var t=el.getAttribute("data-v");UI.cv={t:t,v:UI.cv.v,u:unitsFor(t)[t==="vol"?2:0]};RL.render();};
RL.inp.cvv=function(el){UI.cv.v=el.value;var o=RL.$("cvout");if(o)o.innerHTML=convOut();};
RL.ch.cvu=function(el){UI.cv.u=el.value;var o=RL.$("cvout");if(o)o.innerHTML=convOut();};
RL.act.print=function(){try{window.print();}catch(e){}};
RL.act.reset=function(){
  var ok=true;try{ok=window.confirm(RL.Tp("reset_q"));}catch(e){}
  if(!ok)return;
  ST.prog={};ST.exBest=0;ST.exHist=[];ST.xp=0;ST.streak=0;ST.last="";ST.qok=0;ST.qbad=0;ST.fok=0;ST.fbad=0;RL.save();RL.render();RL.toast(RL.Tp("reset_done"));
};
})();
