/* Recipe Lab - extras: home panels (rank, exam countdown), cook mode, shopping list, backup */
(function(){
"use strict";
var RL=window.RL,R=RL.R,ST=RL.ST,UI=RL.UI,esc=RL.esc,T=RL.T,L=RL.L;

/* ---------- home: rank + exam countdown ---------- */
RL.homePanels=function(){
  var rk=RL.rank(ST.xp),pct=rk.next?Math.round((ST.xp-rk.cur)*100/(rk.next-rk.cur)):100;
  var h='<section class="homep"><div class="panel glass"><h3>🎖️ '+T("rank")+': <span class="mrpro plain">'+esc(rk.name)+'</span></h3><div class="pbar"><i style="width:'+pct+'%;background:linear-gradient(90deg,#f59e0b,#ec4899)"></i></div><small>⭐ '+ST.xp+" XP"+(rk.next?" · "+esc(RL.fill(RL.Tp("next_rank"),{n:rk.nextName,x:rk.next})):"")+"</small></div>";
  h+="</section>";
  return h;
};

/* ---------- cook mode ---------- */
var CK={id:0,i:0,left:0,total:0,run:false,iv:0,ings:false,wl:null,done:false};
function stepTime(txt){
  var m=String(txt).match(/(\d+)(?:\s*-\s*(\d+))?\s*(min|minutes|hour|hours|hr)\b/i);
  if(!m)return 0;
  var n=parseInt(m[1],10);return /^h/i.test(m[3])?n*60:n;
}
function fmt(s){var m=Math.floor(s/60),x=s%60;return (m<10?"0":"")+m+":"+(x<10?"0":"")+x;}
function stopTimer(){if(CK.iv){clearInterval(CK.iv);CK.iv=0;}CK.run=false;}
function beep(){
  try{
    var A=window.AudioContext||window.webkitAudioContext;if(A){var c=new A(),k;
      for(k=0;k<3;k++){(function(k){var o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=0.2;o.start(c.currentTime+k*0.45);o.stop(c.currentTime+k*0.45+0.25);})(k);}
    }
  }catch(e){}
  try{if(navigator.vibrate)navigator.vibrate([300,150,300,150,300]);}catch(e2){}
}
function setStep(i){
  stopTimer();CK.i=i;
  var r=RL.byId(CK.id),mins=stepTime(r.m[i]);
  CK.total=mins*60;CK.left=CK.total;
}
function cookHtml(){
  var r=RL.byId(CK.id),st=RL.steps(r),n=st.length,s=st[CK.i],f=1;
  var h='<div class="ck-top"><button class="ibtn" data-act="cook-close" aria-label="'+esc(RL.Tp("cm_exit"))+'">✕</button><div class="ck-title"><b>'+r.e+" "+esc(r.n)+"</b><small>"+esc(RL.fill(RL.Tp("cm_step"),{n:CK.i+1,t:n}))+'</small></div><button class="ibtn" data-act="cook-ings" aria-label="Ingredients">🧺</button></div>';
  h+='<div class="pbar ck-bar"><i style="width:'+Math.round((CK.i+1)*100/n)+'%"></i></div>';
  if(CK.ings){
    h+='<div class="ck-body"><h3>🧺 '+T("cm_ings")+'</h3><div class="ing sm">'+r.i.map(function(x){return RL.tile(x,{f:f});}).join("")+"</div></div>";
  }else{
    h+='<div class="ck-body"><div class="ck-num">'+(CK.i+1)+'</div><p class="ck-text">'+L(s.en,s.ur)+"</p>";
    if(CK.total>0){
      h+='<div class="ck-timer'+(CK.left===0?" up":"")+'"><span id="cktime">'+fmt(CK.left)+'</span><div class="row center tight"><button class="btn" data-act="cook-timer">'+(CK.run?"⏸ "+T("cm_pause"):"▶ "+T("cm_start"))+'</button><button class="btn alt" data-act="cook-treset">↺ '+T("cm_reset")+"</button></div>"+(CK.left===0?'<b id="ckup">⏰ '+T("cm_time_up")+"</b>":"")+"</div>";
    }
    h+="</div>";
  }
  h+='<div class="ck-nav"><button class="btn alt big" data-act="cook-prev"'+(CK.i===0?" disabled":"")+">◀ "+T("cm_prev")+'</button><button class="btn big" data-act="cook-next">'+(CK.i===n-1?"✔ "+T("cm_finish"):T("cm_next")+" ▶")+"</button></div>";
  return h;
}
function cookRender(){var e=RL.$("cook");if(e)e.innerHTML=cookHtml();}
RL.act.cook=function(el){
  var id=parseInt(el.getAttribute("data-id"),10);
  CK.id=id;CK.ings=false;CK.done=false;setStep(0);
  var e=RL.$("cook");
  if(!e){e=document.createElement("div");e.id="cook";e.className="cookmode";document.body.appendChild(e);}
  e.style.display="block";document.body.classList.add("noscroll");
  cookRender();
  try{if(navigator.wakeLock&&navigator.wakeLock.request){navigator.wakeLock.request("screen").then(function(l){CK.wl=l;},function(){});}}catch(x){}
};
function cookClose(){
  stopTimer();
  var e=RL.$("cook");if(e){e.style.display="none";e.innerHTML="";}
  try{if(CK.wl){CK.wl.release();CK.wl=null;}}catch(x){}
  if(!RL.modalId)document.body.classList.remove("noscroll");
  CK.id=0;
}
RL.act["cook-close"]=cookClose;
RL.act["cook-ings"]=function(){CK.ings=!CK.ings;cookRender();};
RL.act["cook-prev"]=function(){if(CK.i>0){setStep(CK.i-1);CK.ings=false;cookRender();}};
RL.act["cook-next"]=function(){
  var r=RL.byId(CK.id);
  if(CK.i>=r.m.length-1){cookClose();RL.addXP(15);RL.confetti();RL.toast("👩‍🍳 "+RL.Tp("cm_done"));return;}
  setStep(CK.i+1);CK.ings=false;cookRender();
};
RL.act["cook-timer"]=function(){
  if(CK.run){stopTimer();cookRender();return;}
  if(CK.left<=0)CK.left=CK.total;
  CK.run=true;
  CK.iv=setInterval(function(){
    CK.left--;
    var t=RL.$("cktime");if(t)t.textContent=fmt(Math.max(0,CK.left));
    if(CK.left<=0){CK.left=0;stopTimer();beep();cookRender();}
  },1000);
  cookRender();
};
RL.act["cook-treset"]=function(){stopTimer();CK.left=CK.total;cookRender();};
RL.keys.push(function(e){
  if(!CK.id)return;
  if(e.key==="ArrowRight")RL.act["cook-next"]();else if(e.key==="ArrowLeft")RL.act["cook-prev"]();else if(e.key==="Escape")cookClose();
});

/* ---------- backup ---------- */
RL.backupHtml=function(){
  return '<h3 class="sec">💾 '+T("backup_title")+'</h3><div class="glass panel"><p>'+T("backup_p")+'</p><div class="row wrap"><button class="btn" data-act="bk-save">⬇️ '+T("backup_save")+'</button><label class="btn alt filebtn">⬆️ '+T("backup_load")+'<input type="file" accept=".json,application/json" data-ch="bk-load"></label></div></div>';
};
RL.act["bk-save"]=function(){
  try{
    var blob=new Blob([JSON.stringify({app:"recipe-lab-mrpro",v:1,data:ST})],{type:"application/json"});
    var a=document.createElement("a"),d=new Date();
    a.href=URL.createObjectURL(blob);a.download="recipe-lab-backup-"+d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()+".json";
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
  }catch(e){RL.toast("Backup error");}
};
RL.ch["bk-load"]=function(el){
  var f=el.files&&el.files[0];if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){
    try{
      var j=JSON.parse(rd.result),d=j&&j.data;
      if(!d||j.app!=="recipe-lab-mrpro"||typeof d.prog!=="object")throw new Error("bad");
      ["prog","xp","streak","last","best","qok","qbad","fok","fbad","notes","mm","exStat","exBest","exHist","lang","theme"].forEach(function(k){if(d[k]!==undefined)ST[k]=d[k];});
      if(["en","ur","both"].indexOf(ST.lang)<0)ST.lang="en";
      RL.save();RL.render();RL.toast(RL.Tp("backup_ok"));
    }catch(e){RL.toast(RL.Tp("backup_bad"));}
  };
  rd.readAsText(f);
};
})();
