/* Recipe Lab 2 - practice: flashcards 2.0 (spaced repetition), quiz, fill the blank, step order */
(function(){
"use strict";
var RL=window.RL,R=RL.R,GM=RL.GM,ST=RL.ST,UI=RL.UI,esc=RL.esc,T=RL.T,TT=RL.TT,L=RL.L,GORDER=window.GORDER;
var F={q:[],total:0,flip:false,test:true,done:0,again:0,fin:false,started:false};
var Q={on:false,n:10,qs:[],i:0,score:0,ans:-1,combo:0,best:0,wrong:[],fin:false,bonus:0};
var FB={rid:0,blank:{},vals:{},checked:false,reveal:false,res:{},score:0,total:0,temp:null};
var OR={rid:0,order:[],picked:[],checked:false,res:[],hint:false};

function pool(){
  if(UI.only){var r=RL.byId(UI.only);return r?[r]:[];}
  var s=UI.sc;
  return R.filter(function(r){return (s.src==="all"||r.src===s.src)&&(s.g==="all"||r.g===s.g)&&(!s.lv||r.lv===s.lv);});
}
function resetAll(){exStop();EX.on=false;EX.fin=false;F.started=false;F.q=[];F.fin=false;F.done=0;Q.on=false;Q.fin=false;FB.rid=0;OR.rid=0;}

/* ================= helpers ================= */
function ingList(r){
  var sec="",out=[];
  r.i.forEach(function(x,idx){if(x[0]==="#"){sec=x[1];return;}out.push({n:x[0],q:x[1],sec:sec,idx:idx});});
  return out.filter(function(a){return out.filter(function(b){return b.n===a.n&&b.sec===a.sec;}).length===1;});
}
function parseQty(q){
  var m=String(q).match(/^(\d+(?:\.\d+)?)(?:\/(\d+))?\s*(.*)$/);
  if(!m)return null;
  var rest=m[3];if(/^[\-+,]/.test(rest))return null;
  var v=parseFloat(m[1]);if(m[2]){var d=parseFloat(m[2]);if(!d)return null;v=v/d;}
  return {v:v,rest:rest};
}
function fmtNum(x){
  if(x>=20)return String(Math.round(x/5)*5);
  var w=Math.floor(x),f=x-w,q=Math.round(f*4)/4;
  if(q===1){w+=1;q=0;}
  var fs={0:"",0.25:"1/4",0.5:"1/2",0.75:"3/4"}[q];
  if(w===0)return fs||"1/4";
  return w+(fs?" "+fs:"");
}
function qtyOptions(q){
  var p=parseQty(q);if(!p)return null;
  var v=p.v,count=(p.rest===""||/^\(/.test(p.rest));
  var fs=count?[v+1,v+2,v-1,v*2,v+3,v*3]:[v*0.5,v*2,v*1.5,v*0.75,v*3,v*0.25,v*1.25];
  fs=RL.shuffle(fs);
  var out=[],seen={};seen[String(q).toLowerCase()]=1;
  fs.forEach(function(x){
    if(out.length>=3||x<=0||Math.abs(x-v)<1e-9)return;
    if(count&&x<1)return;
    var s=count?(String(Math.round(x))+(p.rest?" "+p.rest:"")):(fmtNum(x)+(p.rest?" "+p.rest:""));
    if(seen[s.toLowerCase()])return;
    seen[s.toLowerCase()]=1;out.push(s);
  });
  return out.length===3?out:null;
}
function uniq(a){var s={},o=[];a.forEach(function(x){if(!s[x]){s[x]=1;o.push(x);}});return o;}
function norm(n){return String(n).toLowerCase().replace(/\(.*?\)/g,"").replace(/[^a-z ]/g,"").replace(/\s+/g," ").trim().replace(/ies$/,"y").replace(/([^s])s$/,"$1");}
function p0(r){return r.o.split(" · ")[0];}
function p1(r){return r.o.split(" · ")[1]||"";}
function mk(t,r,qq,correct,dists,why){
  var opts=[correct].concat(dists).map(function(o){return typeof o==="string"?{en:o,ur:o}:o;});
  var idx=RL.shuffle(opts.map(function(_,i){return i;}));
  var shuffled=idx.map(function(i){return opts[i];});
  return {t:t,rid:r.id,en:qq.en,ur:qq.ur,opts:shuffled,a:idx.indexOf(0),why:why};
}
var ingSets=null;
function sets(){
  if(ingSets)return ingSets;
  ingSets={};R.forEach(function(r){var s={};r.i.forEach(function(x){if(x[0]!=="#")s[norm(x[0])]=1;});ingSets[r.id]=s;});
  return ingSets;
}

/* ================= question builders ================= */
function qQty(r){
  var items=ingList(r).filter(function(x){return parseQty(x.q)&&qtyOptions(x.q);});
  if(!items.length)return null;
  var it=RL.rand(items),d=qtyOptions(it.q),ur=RL.uing(it.n),sec=it.sec?" ("+it.sec+")":"";
  return mk("qty",r,
    {en:"How much "+it.n+sec+" goes into "+r.n+"?",ur:r.n+" mein "+it.n+(ur?" ("+ur+")":"")+sec+" kitna lagta hai?"},
    it.q,d,{en:r.n+": "+it.n+sec+" = "+it.q+".",ur:r.n+" mein "+it.n+sec+" = "+it.q+"."});
}
function qTemp(r){
  var a=p0(r);if(!/°C/.test(a))return null;
  var fry=/fry/i.test(a);
  var others=uniq(R.filter(function(x){return x.id!==r.id&&/°C/.test(p0(x))&&p0(x)!==a&&/fry/i.test(p0(x))===fry;}).map(p0));
  if(others.length<3)others=uniq(R.filter(function(x){return x.id!==r.id&&/°C/.test(p0(x))&&p0(x)!==a;}).map(p0));
  if(others.length<3)return null;
  return mk("temp",r,{en:"What temperature does "+r.n+" need?",ur:r.n+" ke liye kitni temperature chahiye?"},a,RL.shuffle(others).slice(0,3),
    {en:r.n+": "+a+".",ur:r.n+": "+a+"."});
}
function qTime(r){
  var a=p1(r);if(!/\d/.test(a)||!/(min|hour)/.test(a))return null;
  var others=uniq(R.filter(function(x){var b=p1(x);return x.id!==r.id&&/\d/.test(b)&&/(min|hour)/.test(b)&&b!==a;}).map(p1));
  if(others.length<3)return null;
  return mk("time",r,{en:"What is the time for "+r.n+" (bake, cook or chill)?",ur:r.n+" ka waqt kitna hai (bake, pakana ya thanda karna)?"},a,RL.shuffle(others).slice(0,3),
    {en:r.n+": "+a+".",ur:r.n+": "+a+"."});
}
function qOdd(r){
  var mine=ingList(r).map(function(x){return x.n;});
  var mineSet=sets()[r.id];
  if(uniq(mine.map(norm)).length<4)return null;
  var cand=[],ban={salt:1,water:1};
  R.forEach(function(x){if(x.id===r.id||x.g!==r.g)return;x.i.forEach(function(it){if(it[0]==="#")return;var k=norm(it[0]);if(!mineSet[k]&&!ban[k])cand.push(it[0]);});});
  if(!cand.length)R.forEach(function(x){if(x.id===r.id)return;x.i.forEach(function(it){if(it[0]==="#")return;var k=norm(it[0]);if(!mineSet[k]&&!ban[k])cand.push(it[0]);});});
  if(!cand.length)return null;
  var wrong=RL.rand(cand),d=[],seen={};
  RL.shuffle(mine).forEach(function(n){if(d.length<3&&!seen[norm(n)]){seen[norm(n)]=1;d.push(n);}});
  if(d.length<3)return null;
  return mk("odd",r,{en:"Which ingredient is NOT used in "+r.n+"?",ur:r.n+" mein kaun si cheez istemal NAHI hoti?"},wrong,d,
    {en:wrong+" is not in "+r.n+". It uses: "+uniq(mine).slice(0,6).join(", ")+"...",ur:wrong+" "+r.n+" mein nahi hai. Is mein ye hain: "+uniq(mine).slice(0,6).join(", ")+"..."});
}
function qWhich(r){
  var names=uniq(ingList(r).map(function(x){return x.n;})),S=sets(),cnt={},t,i;
  R.forEach(function(x){for(var k in S[x.id])cnt[k]=(cnt[k]||0)+1;});
  var rare=names.filter(function(n){return cnt[norm(n)]<=8;});
  if(rare.length<3)return null;
  for(t=0;t<25;t++){
    var pick=RL.shuffle(rare).slice(0,3),holders=R.filter(function(x){return pick.every(function(n){return S[x.id][norm(n)];});});
    if(holders.length!==1)continue;
    var d=RL.shuffle(R.filter(function(x){return x.id!==r.id&&x.g===r.g;}));
    if(d.length<3)d=d.concat(RL.shuffle(R.filter(function(x){return x.id!==r.id&&x.g!==r.g;})));
    d=d.slice(0,3).map(function(x){return x.n;});
    if(d.length<3)return null;
    return mk("which",r,{en:"Which recipe uses "+pick[0]+", "+pick[1]+" and "+pick[2]+"?",ur:"Kaun si recipe mein "+pick[0]+", "+pick[1]+" aur "+pick[2]+" istemal hote hain?"},r.n,d,
      {en:r.n+" ("+RL.rno(r)+") is the only recipe with all three.",ur:"Teeno sirf "+r.n+" ("+RL.rno(r)+") mein hain."});
  }
  return null;
}
var FIXES=null;
function fixes(){
  if(FIXES)return FIXES;
  FIXES=[];
  R.forEach(function(r){(r.fix||[]).forEach(function(f){
    var m=f.match(/^WAS:\s*(.*?)\s*(?:→|->)\s*NOW:\s*(.*)$/);
    if(m&&m[2].length<=80)FIXES.push({rid:r.id,was:m[1],now:m[2]});
  });});
  return FIXES;
}
function qMist(r){
  var mine=fixes().filter(function(f){return f.rid===r.id;});if(!mine.length)return null;
  var f=RL.rand(mine),d=[],seen={};seen[f.now]=1;
  RL.shuffle(fixes()).forEach(function(x){if(d.length<3&&!seen[x.now]&&x.rid!==r.id){seen[x.now]=1;d.push(x.now);}});
  if(d.length<3)return null;
  return mk("mist",r,{en:"In "+r.n+" your notebook says: \""+f.was+"\". What is the correct version?",ur:r.n+" mein aap ki notebook mein likha hai: \""+f.was+"\". Sahi kya hai?"},f.now,d,
    {en:"Notebook: "+f.was+" → correct: "+f.now,ur:"Notebook: "+f.was+" → sahi: "+f.now});
}
function stepObj(r,i){var s=RL.steps(r)[i];return {en:s.en,ur:s.ur};}
function qFirst(r){
  if(r.m.length<3)return null;
  var correct=stepObj(r,0),d=[];
  if(r.m.length>=4){RL.shuffle(r.m.map(function(_,i){return i;}).slice(1)).slice(0,3).forEach(function(i){d.push(stepObj(r,i));});}
  else{
    var others=R.filter(function(x){return x.id!==r.id&&x.g===r.g;});
    RL.shuffle(others).forEach(function(x){if(d.length<3)d.push(stepObj(x,0));});
  }
  if(d.length<3)return null;
  return mk("first",r,{en:"Which is the FIRST step of "+r.n+"?",ur:r.n+" ka PEHLA step kaun sa hai?"},correct,d,
    {en:"Step 1 of "+r.n+" comes first.",ur:r.n+" ka step 1 sab se pehle aata hai."});
}
function makeQs(p,n){
  var qs=[],seen={},tries=0;
  while(qs.length<n&&tries<n*50&&p.length){
    tries++;
    var r=RL.rand(p),ts=["qty","qty","temp","time","odd","first"];
    if(!UI.only)ts.push("which","which");
    if(r.fix&&r.fix.length)ts.push("mist","mist");
    var t=RL.rand(ts),q=({qty:qQty,temp:qTemp,time:qTime,odd:qOdd,first:qFirst,which:qWhich,mist:qMist})[t](r);
    if(!q)continue;
    var key=q.t+"|"+q.en;if(seen[key])continue;seen[key]=1;qs.push(q);
  }
  return qs;
}
RL.makeQs=makeQs;

/* ================= view shell ================= */
function selHtml(id,label,opts,cur){
  return "<label>"+label+'<select data-ch="'+id+'">'+opts.map(function(o){return '<option value="'+esc(o[0])+'"'+(String(cur)===String(o[0])?" selected":"")+">"+esc(o[1])+"</option>";}).join("")+"</select></label>";
}
function scopeBar(){
  if(UI.only){
    var r=RL.byId(UI.only);
    return '<div class="only glass">🎯 '+T("only_on")+" <b>"+RL.rno(r)+" "+esc(r.n)+'</b><button class="chip" data-act="only-off">✕ '+T("only_off")+"</button></div>";
  }
  var s=UI.sc;
  return '<div class="scope glass">'+
    selHtml("sc-src",T("sc_src"),[["all",RL.Tp("all_src")],["mine",RL.Tp("yours")],["new",RL.Tp("newr")]],s.src)+
    selHtml("sc-g",T("sc_g"),[["all",RL.Tp("all_g")]].concat(GORDER.map(function(g){return [g,RL.gname(g)];})),s.g)+
    selHtml("sc-lv",T("sc_lv"),[["0",RL.Tp("all_lv")]].concat([1,2,3,4,5].map(function(n){return [String(n),"L"+n+" "+RL.lvname(n)];})),s.lv)+
    '<span class="cnt2">'+RL.fill(RL.Tp("in_scope"),{n:pool().length})+"</span></div>";
}
RL.ch["sc-src"]=function(el){UI.sc.src=el.value;resetAll();RL.render();};
RL.ch["sc-g"]=function(el){UI.sc.g=el.value;resetAll();RL.render();};
RL.ch["sc-lv"]=function(el){UI.sc.lv=parseInt(el.value,10)||0;resetAll();RL.render();};
RL.act["only-off"]=function(){UI.only=0;resetAll();RL.render();};

RL.view.practice=function(){
  var tabs=[["fc","🃏","p_fc"],["quiz","❓","p_quiz"],["fill","✍️","p_fill"],["ord","🔢","p_ord"],["exam","🏁","p_exam"]];
  var h='<div class="ptitle"><h2>'+TT("practice_title")+"</h2><p>"+T("practice_p")+'</p></div><div class="seg2 big wrap">'+tabs.map(function(t){
    return '<button class="'+(UI.prac===t[0]?"on":"")+'" data-act="prac-tab" data-v="'+t[0]+'"><span class="ti">'+t[1]+'</span><span class="tx">'+T(t[2])+"</span></button>";
  }).join("")+"</div>"+((UI.prac==="exam"&&EX.on)?"":scopeBar());
  if(!pool().length)return h+'<div class="empty">'+T("no_pool")+"</div>";
  if(UI.prac==="fc"){if(!F.started)fcStart();h+=fcBody();}
  else if(UI.prac==="quiz")h+=quizBody();
  else if(UI.prac==="fill"){if(!FB.rid)fbNew(UI.only);h+=fillBody();}
  else if(UI.prac==="ord"){if(!OR.rid)orNew(UI.only);h+=ordBody();}
  else h+=examBody();
  return h;
};
RL.act["prac-tab"]=function(el){UI.prac=el.getAttribute("data-v");RL.render();};
RL.act["prac-this"]=function(el){
  var id=parseInt(el.getAttribute("data-id"),10),p=el.getAttribute("data-p");
  UI.only=id;UI.prac=p;UI.view="practice";RL.closeModal();resetAll();
  if(p==="quiz")quizStart(8);
  RL.render();try{window.scrollTo(0,0);}catch(e){}
};

/* ================= flashcards 2.0 ================= */
function fcStart(ids,all){
  var p=pool(),q;
  if(ids)q=ids.slice();
  else if(UI.only)q=[UI.only];
  else if(all)q=RL.shuffle(p.map(function(r){return r.id;})).slice(0,20);
  else{
    var due=p.filter(function(r){return RL.isDue(r.id);});
    var seen=due.filter(function(r){return ST.prog[r.id];}).sort(function(a,b){return ST.prog[a.id].d-ST.prog[b.id].d;});
    var fresh=RL.shuffle(due.filter(function(r){return !ST.prog[r.id];}));
    q=seen.concat(fresh).slice(0,30).map(function(r){return r.id;});
  }
  F.q=q;F.total=q.length;F.flip=false;F.done=0;F.again=0;F.fin=false;F.started=true;
}
function nxt(id,k){
  if(k==="again")return RL.Tp("i_now");
  var d=1;
  if(k!=="hard"){d=RL.INT[Math.min(5,RL.box(id)+(k==="easy"?2:1))];}
  return d+" "+RL.Tp(d===1?"day":"days");
}
function fcBody(){
  if(F.fin||(!F.q.length&&F.done>0)){
    return '<div class="qstart glass"><div class="bigemoji">🎉</div><h3>'+T("fc_done")+"</h3><p>"+esc(RL.fill(RL.Tp("fc_done_p"),{n:F.done,a:F.again}))+'</p><div class="row center"><button class="btn" data-act="fc-all">🔁 '+T("fc_again_all")+'</button><button class="btn alt" data-act="nav" data-v="home">🏠 '+T("nav_home")+"</button></div></div>";
  }
  if(!F.q.length){
    return '<div class="qstart glass"><div class="bigemoji">✅</div><h3>'+T("fc_none")+"</h3><p>"+T("fc_none_p")+'</p><div class="row center"><button class="btn" data-act="fc-all">🔁 '+T("fc_review_all")+"</button></div></div>";
  }
  var id=F.q[0],r=RL.byId(id),c=GM[r.g].c;
  var h='<div class="fcbar"><div class="pbar"><i style="width:'+Math.round(F.done*100/Math.max(1,F.total))+'%"></i></div><span>'+F.done+" / "+F.total+'</span><label class="tg"><input type="checkbox" data-ch="fc-test"'+(F.test?" checked":"")+"> "+T("test_mode")+"</label></div>";
  h+='<div class="scene"><div class="tilt3"><div class="card'+(F.flip?" flip":"")+'" id="fcard" data-act="fcflip">';
  h+='<div class="face front" style="--c:'+c+'"><span class="fno">'+RL.rno(r)+'</span><div class="big3d">'+r.e+"</div><h2>"+esc(r.n)+"</h2><p>"+esc(RL.gname(r.g))+" · L"+r.lv+'</p><div class="hint">'+T("fc_hint")+"</div></div>";
  h+='<div class="face back"><h3>'+r.e+" "+esc(r.n)+'</h3><div class="ing sm">'+r.i.map(function(x){return RL.tile(x,{blur:F.test&&x[0]!=="#"});}).join("")+'</div><div class="box tipb">🌡️ <b>'+esc(r.o)+"</b></div>";
  h+='<ol class="steps sm">'+RL.steps(r).map(function(s,i){return '<li><span class="sn">'+(i+1)+"</span><div>"+L(s.en,s.ur)+"</div></li>";}).join("")+"</ol>";
  var tp=RL.tip(r);if(tp)h+='<div class="box tipb">💡 '+L(tp.en,tp.ur)+"</div>";
  h+='<div class="row"><button class="btn alt sm" data-act="open" data-id="'+id+'">'+T("full_recipe")+"</button></div></div>";
  h+="</div></div></div>";
  h+='<div class="rate">'+[["again","bad"],["hard","warn"],["good","ok"],["easy","great"]].map(function(k,i){
    return '<button class="rbtn '+k[1]+'" data-act="fc-rate" data-k="'+k[0]+'"><b>'+(i+1)+" · "+T("r_"+k[0])+"</b><small>"+esc(nxt(id,k[0]))+"</small></button>";
  }).join("")+'</div><p class="hint2 center">'+T("fc_keys")+"</p>";
  return h;
}
RL.act.fcflip=function(el){F.flip=!F.flip;el.classList.toggle("flip",F.flip);};
RL.ch["fc-test"]=function(el){F.test=el.checked;RL.render();};
RL.act["fc-all"]=function(){fcStart(null,true);RL.render();};
function fcRate(k){
  if(!F.q.length)return;
  var card=RL.$("fcard");
  if(!F.flip){F.flip=true;if(card)card.classList.add("flip");return;}
  var id=F.q.shift(),p=ST.prog[id]||(ST.prog[id]={b:0,d:0}),now=Date.now();
  if(k==="again"){p.b=0;p.d=now;F.q.splice(Math.min(3,F.q.length),0,id);F.again++;RL.addXP(1);}
  else{
    if(k==="hard"){p.b=Math.max(1,p.b);p.d=now+RL.DAY;}
    else{p.b=Math.min(5,p.b+(k==="easy"?2:1));p.d=now+RL.INT[p.b]*RL.DAY;}
    F.done++;RL.addXP(k==="hard"?3:5);
  }
  F.flip=false;
  if(!F.q.length){F.fin=true;RL.addXP(10);RL.confetti();}
  RL.save();RL.render();
}
RL.act["fc-rate"]=function(el){fcRate(el.getAttribute("data-k"));};
RL.keys.push(function(e){
  if(UI.view!=="practice"||UI.prac!=="fc"||RL.modalId||!F.q.length)return;
  if(e.key===" "){e.preventDefault();var c=RL.$("fcard");if(c){F.flip=!F.flip;c.classList.toggle("flip",F.flip);}}
  else if(e.key==="1")fcRate("again");else if(e.key==="2")fcRate("hard");else if(e.key==="3")fcRate("good");else if(e.key==="4")fcRate("easy");
});
/* reveal a blurred quantity without flipping the card */
document.addEventListener("click",function(e){
  var t=e.target.closest?e.target.closest(".tile.blur"):null;
  if(t){t.classList.remove("blur");e.stopPropagation();}
},true);

/* ================= quiz ================= */
function quizStart(n){
  Q.n=n;Q.qs=makeQs(pool(),n);Q.i=0;Q.score=0;Q.ans=-1;Q.combo=0;Q.best=0;Q.wrong=[];Q.fin=false;Q.on=Q.qs.length>0;Q.bonus=0;
  if(!Q.on)RL.toast(RL.Tp("no_pool"));
}
function quizBody(){
  var h="";
  if(Q.fin){
    var tot=Q.qs.length,pct=Math.round(Q.score*100/Math.max(1,tot));
    h+='<div class="qstart glass"><div class="bigemoji">'+(pct>=80?"🏆":pct>=50?"👏":"💪")+"</div><h3>"+esc(RL.fill(RL.Tp("q_score"),{s:Q.score,t:tot}))+"</h3><p>"+T(pct>=80?"q_great":pct>=50?"q_good":"q_try")+" +"+Q.bonus+" XP</p>";
    if(Q.wrong.length)h+="<h4>"+T("q_missed")+'</h4><div class="chips2 center">'+Q.wrong.map(function(id){var r=RL.byId(id);return '<button class="mini" data-act="open" data-id="'+id+'">'+r.e+" "+RL.rno(r)+" "+esc(r.n)+"</button>";}).join("")+"</div>";
    h+='<div class="row center"><button class="btn" data-act="quiz-go" data-n="'+Q.n+'">🔁 '+T("q_again")+"</button>";
    if(Q.wrong.length)h+='<button class="btn alt" data-act="quiz-missed">🃏 '+T("q_practice_missed")+"</button>";
    return h+"</div></div>";
  }
  if(!Q.on){
    var tot2=ST.qok+ST.qbad,acc=tot2?Math.round(ST.qok*100/tot2):0;
    return '<div class="qstart glass"><div class="bigemoji">❓</div><h3>'+T("quiz_title")+"</h3><p>"+T("quiz_p")+'</p><div class="row center"><button class="btn big" data-act="quiz-go" data-n="10">'+T("q_ten")+'</button><button class="btn alt big" data-act="quiz-go" data-n="20">'+T("q_twenty")+"</button></div>"+(tot2?"<small>"+esc(RL.fill(RL.Tp("q_stats"),{a:acc,t:tot2}))+"</small>":"")+"</div>";
  }
  var q=Q.qs[Q.i],letters=["A","B","C","D"];
  h+='<div class="fcbar"><div class="pbar"><i style="width:'+Math.round(Q.i*100/Q.qs.length)+'%"></i></div><span>'+(Q.i+1)+" / "+Q.qs.length+"</span><span>✅ "+Q.score+"</span>"+(Q.combo>=2?'<span class="combo">🔥 x'+Q.combo+"</span>":"")+"</div>";
  h+='<div class="qcard glass"><span class="qtag">'+T("qt_"+q.t)+'</span><h3 class="qtext">'+L(q.en,q.ur)+'</h3><div class="opts">'+q.opts.map(function(o,i){
    var cls="";if(Q.ans>=0){if(i===q.a)cls=" ok";else if(i===Q.ans)cls=" bad";else cls=" dim";}
    return '<button class="opt'+cls+'" data-act="qa" data-i="'+i+'"><span class="ol">'+letters[i]+'</span><span class="ot">'+L(o.en,o.ur)+"</span></button>";
  }).join("")+"</div>";
  if(Q.ans>=0){
    var good=Q.ans===q.a;
    h+='<div class="box '+(good?"tipb":"mkb")+'"><b>'+(good?"✅ "+T("q_right"):"❌ "+T("q_wrong"))+"</b> "+L(q.why.en,q.why.ur)+'</div><div class="row"><button class="btn" data-act="qnext">'+T(Q.i+1>=Q.qs.length?"q_finish":"q_next")+" ➜</button></div>";
  }
  return h+"</div>";
}
RL.act["quiz-go"]=function(el){quizStart(parseInt(el.getAttribute("data-n"),10)||10);RL.render();};
RL.act.qa=function(el){
  if(Q.ans>=0||!Q.on)return;
  var i=parseInt(el.getAttribute("data-i"),10),q=Q.qs[Q.i];Q.ans=i;
  if(i===q.a){Q.score++;Q.combo++;if(Q.combo>Q.best)Q.best=Q.combo;ST.qok++;RL.addXP(10);}
  else{
    Q.combo=0;ST.qbad++;if(Q.wrong.indexOf(q.rid)<0)Q.wrong.push(q.rid);
    var p=ST.prog[q.rid];if(p){p.b=Math.max(0,p.b-1);p.d=Date.now();}
  }
  RL.save();RL.render();
};
RL.act.qnext=function(){
  Q.i++;Q.ans=-1;
  if(Q.i>=Q.qs.length){
    Q.fin=true;Q.on=false;
    var pct=Q.score/Math.max(1,Q.qs.length);Q.bonus=pct>=0.8?20:(pct>=0.5?10:0);
    if(Q.bonus)RL.addXP(Q.bonus);
    if(pct>=0.8)RL.confetti();
  }
  RL.render();
};
RL.act["quiz-missed"]=function(){var ids=Q.wrong.slice();UI.prac="fc";fcStart(ids);RL.render();};
RL.keys.push(function(e){
  if(UI.view!=="practice"||UI.prac!=="quiz"||RL.modalId||!Q.on)return;
  var q=Q.qs[Q.i],n=parseInt(e.key,10);
  if(Q.ans<0&&n>=1&&n<=q.opts.length){RL.act.qa({getAttribute:function(){return String(n-1);}});}
  else if(Q.ans>=0&&(e.key==="Enter"||e.key===" ")){e.preventDefault();RL.act.qnext();}
});

/* ================= fill the blank ================= */
function parseNum(s){
  s=String(s).trim().replace(",",".");
  var m=s.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);if(m&&+m[3])return +m[1]+(+m[2])/(+m[3]);
  m=s.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+)$/);if(m&&+m[2])return parseFloat(m[1])/(+m[2]);
  if(!/^\d+(\.\d+)?$/.test(s))return null;
  return parseFloat(s);
}
function fbNew(rid){
  var p=pool(),r=rid?RL.byId(rid):null;
  if(!r){var c=p.filter(function(x){return ingList(x).filter(function(i){return parseQty(i.q);}).length>=3;});r=RL.rand(c.length?c:p);}
  if(!r)return;
  var nums=ingList(r).filter(function(i){return parseQty(i.q);});
  var k=Math.min(8,Math.max(Math.min(3,nums.length),Math.ceil(nums.length*0.5)));
  var chosen=RL.shuffle(nums).slice(0,k),blank={};
  chosen.forEach(function(i){blank[i.idx]=true;});
  var a=p0(r),m=a.match(/(\d{2,3})(?:\s*-\s*(\d{2,3}))?\s*°C/),temp=null;
  if(m&&!/fry/i.test(a)){temp={lo:+m[1],hi:m[2]?+m[2]:+m[1],txt:a};}
  FB={rid:r.id,blank:blank,vals:{},checked:false,reveal:false,res:{},score:0,total:k+(temp?1:0),temp:temp};
}
function fillBody(){
  var r=RL.byId(FB.rid);if(!r)return "";
  var h='<div class="fbcard glass"><h3>'+r.e+" "+RL.rno(r)+" "+esc(r.n)+"</h3><p>"+T("fill_p")+'</p><div class="ing">'+r.i.map(function(x,idx){
    if(x[0]==="#")return RL.tile(x);
    if(!FB.blank[idx])return RL.tile(x);
    var pq=parseQty(x[1]),val=FB.vals[idx]||"",cls="",extra="";
    if(FB.checked){
      var ok=FB.res[idx];cls=ok?" ok":" bad";
      if(!ok||FB.reveal)extra='<small class="corr">✔ '+esc(x[1])+"</small>";
    }
    var inp='<input class="fbi'+cls+'" data-in="fb" data-k="'+idx+'" inputmode="decimal" autocomplete="off" placeholder="?" value="'+esc(val)+'"'+(FB.checked?" disabled":"")+"> "+esc(pq?pq.rest:"")+extra;
    return RL.tile(x,{input:inp});
  }).join("")+"</div>";
  if(FB.temp){
    var tv=FB.vals.T||"",tc="",te="";
    if(FB.checked){tc=FB.res.T?" ok":" bad";if(!FB.res.T||FB.reveal)te=' <small class="corr">✔ '+esc(FB.temp.txt)+"</small>";}
    h+='<div class="box tipb trow">🌡️ '+T("fill_temp")+' <input class="fbi'+tc+'" data-in="fb" data-k="T" inputmode="numeric" placeholder="?" autocomplete="off" value="'+esc(tv)+'"'+(FB.checked?" disabled":"")+"> °C"+te+"</div>";
  }
  if(FB.checked&&!FB.reveal)h+='<div class="box '+(FB.score===FB.total?"tipb":"fixb")+'"><b>'+esc(RL.fill(RL.Tp("fill_score"),{s:FB.score,t:FB.total}))+"</b></div>";
  h+='<div class="row wrap">'+(FB.checked?"":'<button class="btn" data-act="fb-check">✔ '+T("check")+'</button><button class="btn alt" data-act="fb-show">👁 '+T("show_ans")+"</button>")+'<button class="btn '+(FB.checked?"":"alt")+'" data-act="fb-new">➜ '+T("next_recipe")+"</button></div></div>";
  return h;
}
RL.inp.fb=function(el){FB.vals[el.getAttribute("data-k")]=el.value;};
RL.act["fb-check"]=function(){
  var r=RL.byId(FB.rid),score=0;
  Object.keys(FB.blank).forEach(function(idx){
    var ans=parseQty(r.i[idx][1]).v,u=parseNum(FB.vals[idx]||"");
    var ok=u!==null&&Math.abs(u-ans)<0.011;FB.res[idx]=ok;if(ok)score++;
  });
  if(FB.temp){var t=parseNum(FB.vals.T||"");var ok=t!==null&&t>=FB.temp.lo&&t<=FB.temp.hi;FB.res.T=ok;if(ok)score++;}
  FB.score=score;FB.checked=true;ST.fok+=score;ST.fbad+=FB.total-score;
  RL.addXP(score*4+(score===FB.total?10:0));
  if(score===FB.total)RL.confetti();
  RL.save();RL.render();
};
RL.act["fb-show"]=function(){
  var r=RL.byId(FB.rid);
  Object.keys(FB.blank).forEach(function(idx){FB.res[idx]=false;});
  if(FB.temp)FB.res.T=false;
  FB.checked=true;FB.reveal=true;void r;RL.render();
};
RL.act["fb-new"]=function(){fbNew(UI.only);RL.render();};

/* ================= step order ================= */
function orNew(rid){
  var p=pool().filter(function(r){return r.m.length>=3&&r.m.length<=8;}),r=rid?RL.byId(rid):RL.rand(p.length?p:pool());
  if(!r)return;
  var n=r.m.length,idx=[],i;for(i=0;i<n;i++)idx.push(i);
  var sh=RL.shuffle(idx),t=0;
  while(n>=2&&sh.join()===idx.join()&&t++<30)sh=RL.shuffle(idx);
  OR={rid:r.id,order:sh,picked:[],checked:false,res:[],hint:false};
}
function ordBody(){
  var r=RL.byId(OR.rid);if(!r)return "";
  var st=RL.steps(r),n=st.length,left=OR.order.filter(function(i){return OR.picked.indexOf(i)<0;});
  var h='<div class="fbcard glass"><h3>'+r.e+" "+RL.rno(r)+" "+esc(r.n)+"</h3><p>"+T("ord_p")+"</p>";
  h+='<div class="ordgrid"><div><h4>'+T("ord_pool")+'</h4><div class="ordlist">'+(left.length?left.map(function(i){
    return '<button class="ostep" data-act="ord-pick" data-i="'+i+'"><span class="ot">'+L(st[i].en,st[i].ur)+"</span></button>";
  }).join(""):'<div class="empty sm">'+T("ord_all")+"</div>")+"</div></div>";
  h+="<div><h4>"+T("ord_yours")+'</h4><div class="ordlist">'+(OR.picked.length?OR.picked.map(function(i,pos){
    var cls=OR.checked?(OR.res[pos]?" ok":" bad"):"";
    return '<button class="ostep picked'+cls+'" data-act="ord-unpick" data-p="'+pos+'"><span class="sn">'+(pos+1)+'</span><span class="ot">'+L(st[i].en,st[i].ur)+"</span></button>";
  }).join(""):'<div class="empty sm">'+T("ord_empty")+"</div>")+"</div></div></div>";
  if(OR.hint)h+='<div class="box tipb">💡 '+T("ord_first")+" <b>"+L(st[0].en,st[0].ur)+"</b></div>";
  if(OR.checked){
    var good=OR.res.filter(Boolean).length;
    h+='<div class="box '+(good===n?"tipb":"fixb")+'"><b>'+esc(RL.fill(RL.Tp("ord_score"),{s:good,t:n}))+"</b>";
    if(good<n)h+='<ol class="steps sm">'+st.map(function(s,i){return '<li><span class="sn">'+(i+1)+"</span><div>"+L(s.en,s.ur)+"</div></li>";}).join("")+"</ol>";
    h+="</div>";
  }
  h+='<div class="row wrap">';
  if(!OR.checked)h+='<button class="btn" data-act="ord-check"'+(OR.picked.length===n?"":" disabled")+">✔ "+T("check")+'</button><button class="btn alt" data-act="ord-hint">💡 '+T("hint")+'</button><button class="btn alt" data-act="ord-reset">↺ '+T("reset_btn")+"</button>";
  else h+='<button class="btn alt" data-act="ord-reset">↺ '+T("try_again")+"</button>";
  h+='<button class="btn '+(OR.checked?"":"alt")+'" data-act="ord-new">➜ '+T("next_recipe")+"</button></div></div>";
  return h;
}
RL.act["ord-pick"]=function(el){if(OR.checked)return;OR.picked.push(parseInt(el.getAttribute("data-i"),10));RL.render();};
RL.act["ord-unpick"]=function(el){if(OR.checked)return;OR.picked.splice(parseInt(el.getAttribute("data-p"),10),1);RL.render();};
RL.act["ord-reset"]=function(){OR.picked=[];OR.checked=false;OR.res=[];RL.render();};
RL.act["ord-hint"]=function(){OR.hint=true;RL.render();};
RL.act["ord-new"]=function(){orNew(UI.only);RL.render();};
RL.act["ord-check"]=function(){
  var r=RL.byId(OR.rid),n=r.m.length;
  if(OR.picked.length!==n)return;
  OR.res=OR.picked.map(function(i,pos){return i===pos;});
  var good=OR.res.filter(Boolean).length;
  OR.checked=true;RL.addXP(good*3+(good===n?10:0));
  if(good===n)RL.confetti();
  RL.save();RL.render();
};

/* ================= exam simulator ================= */
var EX={on:false,fin:false,qs:[],ans:[],i:0,left:0,total:1200,iv:0,t0:0,score:0,pct:0};
function exStop(){if(EX.iv){clearInterval(EX.iv);EX.iv=0;}}
function exStart(){
  exStop();
  var qs=makeQs(pool(),30);
  if(!qs.length){RL.toast(RL.Tp("no_pool"));return;}
  EX.qs=qs;EX.ans=qs.map(function(){return -1;});EX.i=0;EX.on=true;EX.fin=false;EX.total=Math.min(1200,Math.max(240,qs.length*40));EX.left=EX.total;EX.t0=Date.now();
  EX.iv=setInterval(function(){
    EX.left--;
    var t=RL.$("examt");if(t)t.textContent=exFmt(Math.max(0,EX.left));
    if(EX.left<=0)exFinish();
  },1000);
}
function exFmt(s){var m=Math.floor(s/60),x=s%60;return (m<10?"0":"")+m+":"+(x<10?"0":"")+x;}
function exFinish(){
  exStop();if(!EX.on)return;
  EX.on=false;EX.fin=true;
  var score=0,wrong=[];
  EX.qs.forEach(function(q,i){if(EX.ans[i]===q.a)score++;else{if(wrong.indexOf(q.rid)<0)wrong.push(q.rid);}});
  ST.exStat=ST.exStat||{};["g","lv","t"].forEach(function(k){ST.exStat[k]=ST.exStat[k]||{};});
  EX.qs.forEach(function(q,i){var rr=RL.byId(q.rid),ok=EX.ans[i]===q.a?1:0;if(!rr)return;
    [["g",rr.g],["lv",String(rr.lv)],["t",q.t]].forEach(function(x){var o=ST.exStat[x[0]][x[1]]||(ST.exStat[x[0]][x[1]]=[0,0]);o[0]+=ok;o[1]++;});});
  EX.score=score;EX.pct=Math.round(score*100/EX.qs.length);EX.wrong=wrong;EX.used=Math.max(1,Math.round((Date.now()-EX.t0)/60000));
  wrong.forEach(function(id){var pr=ST.prog[id];if(pr){pr.b=Math.max(0,pr.b-1);pr.d=Date.now();}});
  if(EX.pct>ST.exBest)ST.exBest=EX.pct;
  ST.exHist=(ST.exHist||[]).concat([[Date.now(),EX.pct]]).slice(-10);
  ST.qok+=score;ST.qbad+=EX.qs.length-score;
  RL.addXP(score*3+(EX.pct>=85?25:0));
  if(EX.pct>=70)RL.confetti();
  RL.save();
  if(UI.view==="practice"&&UI.prac==="exam")RL.render();
}
function examBody(){
  var L2=RL.L;
  if(EX.fin){
    var g=EX.pct>=85?"exam_dist":EX.pct>=70?"exam_merit":EX.pct>=50?"exam_pass":"exam_retry";
    var h='<div class="qstart glass"><div class="bigemoji">'+(EX.pct>=85?"🏆":EX.pct>=70?"🥇":EX.pct>=50?"👍":"💪")+"</div><h3>"+T("exam_result")+'</h3><div class="examscore">'+EX.pct+'%</div><p><b>'+esc(RL.fill(RL.Tp("q_score"),{s:EX.score,t:EX.qs.length}))+"</b> · "+T("exam_grade")+": <b>"+T(g)+"</b></p><small>"+esc(RL.fill(RL.Tp("exam_used"),{m:EX.used}))+" · "+esc(RL.fill(RL.Tp("exam_best"),{s:ST.exBest}))+"</small>";
    if(EX.wrong.length)h+="<h4>"+T("q_missed")+'</h4><div class="chips2 center">'+EX.wrong.map(function(id){var r=RL.byId(id);return '<button class="mini" data-act="open" data-id="'+id+'">'+r.e+" "+RL.rno(r)+" "+esc(r.n)+"</button>";}).join("")+"</div>";
    h+='<div class="row center"><button class="btn big" data-act="exam-go">🔁 '+T("exam_again")+"</button>"+(EX.wrong.length?'<button class="btn alt big" data-act="exam-missed">🃏 '+T("q_practice_missed")+"</button>":"")+"</div></div>";
    var wr=EX.qs.map(function(q,i){return {q:q,i:i};}).filter(function(x){return EX.ans[x.i]!==x.q.a;});
    h+=RL.weakHtml();h+='<h3 class="sec">'+T("exam_review")+"</h3>";
    if(!wr.length)return h+'<div class="box tipb">🎉 '+T("exam_none")+"</div>";
    return h+wr.map(function(x){
      var q=x.q,you=EX.ans[x.i];
      return '<div class="qcard glass rev"><span class="qtag">'+T("qt_"+q.t)+'</span><p class="qtext sm">'+L2(q.en,q.ur)+'</p><div class="box mkb">❌ '+T("exam_you")+" <b>"+(you<0?T("exam_unanswered"):L2(q.opts[you].en,q.opts[you].ur))+'</b></div><div class="box tipb">✅ '+T("exam_right")+" <b>"+L2(q.opts[q.a].en,q.opts[q.a].ur)+"</b><br><small>"+L2(q.why.en,q.why.ur)+"</small></div></div>";
    }).join("");
  }
  if(!EX.on){
    return '<div class="qstart glass"><div class="bigemoji">🏁</div><h3>'+T("p_exam")+"</h3><p>"+T("exam_p")+'</p><div class="row center"><button class="btn big" data-act="exam-go">'+T("exam_start")+"</button></div>"+(ST.exBest?"<small>"+esc(RL.fill(RL.Tp("exam_best"),{s:ST.exBest}))+"</small>":"")+"</div>"+RL.weakHtml();
  }
  var q=EX.qs[EX.i],letters=["A","B","C","D"],n=EX.qs.length,ans=EX.ans.filter(function(a){return a>=0;}).length;
  var h2='<div class="fcbar"><div class="pbar"><i style="width:'+Math.round(ans*100/n)+'%"></i></div><span>'+esc(RL.fill(RL.Tp("exam_q"),{n:EX.i+1,t:n}))+'</span><span class="examtime">⏱ <b id="examt">'+exFmt(Math.max(0,EX.left))+"</b></span></div>";
  h2+='<div class="qcard glass"><span class="qtag">'+T("qt_"+q.t)+'</span><h3 class="qtext">'+L2(q.en,q.ur)+'</h3><div class="opts">'+q.opts.map(function(o,i){
    return '<button class="opt'+(EX.ans[EX.i]===i?" picked":"")+'" data-act="exam-pick" data-i="'+i+'"><span class="ol">'+letters[i]+'</span><span class="ot">'+L2(o.en,o.ur)+"</span></button>";
  }).join("")+'</div><div class="row wrap"><button class="btn alt" data-act="exam-prev"'+(EX.i===0?" disabled":"")+">◀ "+T("exam_prev")+"</button>"+(EX.i<n-1?'<button class="btn" data-act="exam-next">'+T("exam_next")+" ▶</button>":"")+'<button class="btn '+(EX.i<n-1?"alt":"")+'" data-act="exam-finish">🏁 '+T("exam_finish")+"</button></div></div>";
  var dots='<div class="exdots">'+EX.ans.map(function(a,i){return '<button class="exd'+(a>=0?" on":"")+(i===EX.i?" cur":"")+'" data-act="exam-jump" data-i="'+i+'" aria-label="'+(i+1)+'">'+(i+1)+"</button>";}).join("")+"</div>";
  return h2+dots;
}
RL.act["exam-go"]=function(){exStart();RL.render();};
RL.act["exam-pick"]=function(el){if(!EX.on)return;EX.ans[EX.i]=parseInt(el.getAttribute("data-i"),10);RL.render();};
RL.act["exam-next"]=function(){if(EX.i<EX.qs.length-1){EX.i++;RL.render();}};
RL.act["exam-prev"]=function(){if(EX.i>0){EX.i--;RL.render();}};
RL.act["exam-jump"]=function(el){EX.i=parseInt(el.getAttribute("data-i"),10);RL.render();};
RL.act["exam-finish"]=function(){exFinish();};
RL.act["weak-go"]=function(el){
  var g=el.getAttribute("data-g"),lv=parseInt(el.getAttribute("data-lv"),10)||0;
  resetAll();UI.sc={src:"all",g:g||"all",lv:lv};UI.prac="fc";RL.render();
};
RL.act["exam-missed"]=function(){var ids=EX.wrong.slice();UI.prac="fc";fcStart(ids);RL.render();};
})();
