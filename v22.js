/* v22: Chef Academy (lessons) + Virtual Kitchen (weigh, cook, score, report). Practice only, not a certificate. */
(function(){
"use strict";
var RL=window.RL,R=RL.R,esc=RL.esc,K,v={},done={};
try{done=JSON.parse(localStorage.getItem("rl_academy")||"{}");}catch(e){}
function T(a,b){return K.TR(a,b);}
function $(s){return document.querySelector("dialog.gm[open] "+s);}
function on(s,f){$(s).onclick=function(e){e.stopPropagation();f();};}
function btn(id,l){return '<button class="btn big qg" id="'+id+'">'+l+"</button>";}
function head(t,p){return '<div class="qh"><h2>'+t+"</h2><p>"+p+"</p></div>";}
/* lesson: [icon, en title, ru title, en text, ru text, en question, ru question, options (first is right)] */
var L=[
["🧼","Clean and safe","Safai aur hifazat","Wash hands with soap for 20 seconds. Keep raw chicken apart from ready food. Cook chicken to 74°C inside.","20 second sabun se haath dhoyein. Kacha chicken tayyar khane se alag rakhein. Chicken andar se 74°C tak pakayein.","Safe inside temperature for chicken?","Chicken ka andar ka mehfooz temperature?",["74°C","50°C","60°C"]],
["🔪","Knife skills","Chhuri ka istemal","Curl your fingers like a claw and keep the thumb behind them. A sharp knife on a steady board is safer.","Ungliyan panje ki tarah morein aur angootha peeche rakhein. Tez chhuri aur jama hua board zyada mehfooz hai.","How should the fingers hold food?","Cheez pakarte waqt ungliyan kaisi hon?",["Curled like a claw","Flat and straight","Under the blade"]],
["⚖️","Measuring","Naap tol","Put the empty bowl on the scale and press Tare. 1 tbsp = 15 ml, 1 tsp = 5 ml. Grams measure weight, ml measures volume.","Khali bowl scale par rakh kar Tare dabayein. 1 tbsp = 15 ml, 1 tsp = 5 ml.","What does Tare do?","Tare kya karta hai?",["Sets the bowl weight to zero","Heats the bowl","Doubles the weight"]],
["🔥","Heat control","Aanch","High heat browns fast but can leave the middle raw. Medium heat cooks more evenly. Preheat the oven first.","Tez aanch bahar jaldi jalati hai aur andar kacha reh sakta hai. Darmiyani aanch behtar hai. Oven pehle garam karein.","Outside dark, inside raw. Why?","Bahar kala, andar kacha. Kyun?",["Heat too high","Heat too low","Too much salt"]]];
function home(){
  K=window.RLkit;var n=Object.keys(done).length;
  K.show(head("🎓 Chef Academy",T("Learn a skill, then practise in the kitchen.","Hunar seekhein, phir kitchen mein mashq karein.")+" ("+n+"/"+L.length+")")+L.map(function(l,i){return '<button class="btn alt big" data-i="'+i+'">'+(done[i]?"✅ ":l[0]+" ")+T(l[1],l[2])+"</button>";}).join("")+btn("vk","👩‍🍳 "+T("Enter the Kitchen","Virtual Kitchen mein jayein")));
  document.querySelectorAll("dialog.gm [data-i]").forEach(function(b){b.onclick=function(e){e.stopPropagation();lesson(+b.dataset.i);};});on("#vk",function(){window.RLkitchen3d();});
}
function lesson(i){
  var l=L[i],o=l[7].map(function(x,j){return [x,j];}).sort(function(){return Math.random()-.5;});
  K.show(head(l[0]+" "+T(l[1],l[2]),T(l[3],l[4]))+"<h3>"+T(l[5],l[6])+"</h3>"+o.map(function(x){return '<button class="btn alt big" data-a="'+x[1]+'">'+x[0]+"</button>";}).join("")+'<p id="fb" aria-live="polite"></p>'+btn("bk","← "+T("Lessons","Asbaq")));
  on("#bk",home);
  document.querySelectorAll("dialog.gm [data-a]").forEach(function(b){b.onclick=function(e){e.stopPropagation();var ok=b.dataset.a==="0";$("#fb").textContent=ok?"✅ "+T("Correct","Sahi"):"❌ "+T("Read the note again and try.","Upar parh kar dobara koshish karein.");if(ok){done[i]=1;try{localStorage.setItem("rl_academy",JSON.stringify(done));}catch(x){}K.party("⭐",12);}};});
}
/* only plain g/ml quantities are weighed, so nothing is invented */
function weighable(r){return r.i.map(function(x){var m=String(x[1]).match(/^\s*([\d.]+)\s*(kg|g|gm|ml)\s*$/i);return m?{n:x[0],t:Math.round(m[2].toLowerCase()==="kg"?m[1]*1000:+m[1]),u:/ml/i.test(m[2])?"ml":"g"}:null;}).filter(Boolean);}
function pickDish(){
  var l=R.filter(function(r){return r.src!=="new"&&weighable(r).length>=3&&r.m.length>1;});
  K.show(head("👩‍🍳 Virtual Kitchen",T("Choose a dish. Mistakes cost points but never end the game.","Dish chunein. Ghalti par number katenge, game band nahi hogi."))+l.map(function(r){return '<button class="btn alt big" data-r="'+r.id+'">'+r.e+" "+esc(r.n)+"</button>";}).join(""));
  document.querySelectorAll("dialog.gm [data-r]").forEach(function(b){b.onclick=function(e){e.stopPropagation();var r=R.find(function(x){return x.id===+b.dataset.r;});v={r:r,w:weighable(r),score:1000,log:[]};hands();};});
}
function lose(p,why){v.score=Math.max(0,v.score-p);v.log.push("−"+p+" · "+why);}
function hands(){
  K.show(head("🧼 "+T("Before you start","Shuru karne se pehle"),T("What will you do first?","Pehle kya karenge?"))+btn("h1",T("Wash hands","Haath dhoyein"))+btn("h2",T("Start cooking at once","Seedha pakana shuru")));
  on("#h1",function(){weigh(0);});on("#h2",function(){lose(100,T("Hands were not washed","Haath nahi dhoye"));weigh(0);});
}
function weigh(i){
  var w=v.w[i];if(!w)return method(0);
  var val=0,tol=Math.max(2,w.t*.03),step=Math.max(1,Math.round(w.t/50));
  K.show(head("⚖️ "+esc(w.n),T("Measure exactly","Theek naapein")+": "+w.t+" "+w.u+" ("+(i+1)+"/"+v.w.length+")")+'<div class="vk-lcd" id="lcd">0 '+w.u+'</div><div class="vk-meter"><i id="fill"></i><s></s></div><div class="vk-row"><button class="btn" id="big">+ '+step*5+'</button><button class="btn" id="one">+ '+step+'</button><button class="btn" id="fine">+ 1</button><button class="btn alt" id="rm">− '+step+'</button><button class="btn alt" id="rm1">− 1</button></div>'+btn("ok","✔ "+T("Add to bowl","Bowl mein daalein")));
  function set(d){val=Math.max(0,val+d);var l=$("#lcd"),diff=val-w.t;l.textContent=val+" "+w.u;l.className="vk-lcd"+(Math.abs(diff)<=tol?" good":diff>0?" over":"");$("#fill").style.width=Math.min(100,val/w.t*75)+"%";}
  [["#big",step*5],["#one",step],["#fine",1],["#rm",-step],["#rm1",-1]].forEach(function(a){on(a[0],function(){set(a[1]);});});
  on("#ok",function(){var diff=val-w.t;if(Math.abs(diff)>tol){var p=Math.abs(diff)/w.t>.15?80:30;lose(p,w.n+": "+T("needed","chahiye tha")+" "+w.t+", "+T("you added","aap ne daala")+" "+val+" "+w.u);}weigh(i+1);});
}
function method(i){
  var r=v.r,m=RL.ST.lang==="ur"&&r.u&&r.u.m&&r.u.m.length===r.m.length?r.u.m:r.m;
  if(i>=m.length)return report();
  var temp=r.m[i].match(/(\d{3})(?:\s*-\s*(\d{3}))?\s*°C/)||(/bake/i.test(r.m[i])&&String(r.o).match(/(\d{3})(?:\s*-\s*(\d{3}))?\s*°C/));
  K.show(head(r.e+" "+T("Step","Step")+" "+(i+1)+"/"+m.length,esc(m[i]))+(temp?'<label class="vk-temp">'+T("Set the oven","Oven set karein")+': <b id="tv">100°C</b><input type="range" id="tr" min="100" max="280" step="5" value="100"></label>':"")+btn("nx","✔ "+T("Done","Ho gaya")));
  if(temp)$("#tr").oninput=function(){$("#tv").textContent=this.value+"°C";};
  on("#nx",function(){if(temp){var x=+$("#tr").value,lo=+temp[1],hi=+(temp[2]||temp[1]);if(x<lo-5||x>hi+5)lose(100,T("Oven","Oven")+" "+x+"°C, "+T("recipe says","recipe mein")+" "+lo+(hi>lo?"-"+hi:"")+"°C: "+(x>hi?T("it can burn","jal sakta hai"):T("it can stay raw","kacha reh sakta hai")));}method(i+1);});
}
function report(){
  var s=v.score>=900?3:v.score>=700?2:1;K.party("🎉",24);
  K.show(head("📋 "+esc(v.r.n),"⭐".repeat(s)+" · "+v.score+" / 1000")+(v.log.length?"<h3>"+T("What to practise","Kis cheez ki mashq karein")+"</h3><ul>"+v.log.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul>":"<p>"+T("No mistakes. Excellent!","Koi ghalti nahi. Zabardast!")+"</p>")+btn("ag","↻ "+T("Cook again","Dobara pakayein"))+btn("ac","🎓 Chef Academy"));
  on("#ag",function(){v={r:v.r,w:v.w,score:1000,log:[]};hands();});on("#ac",home);
}
window.RLacademy=home;
var s=document.createElement("style");s.textContent=".vk-lcd{font:800 40px monospace;text-align:center;padding:14px;border-radius:14px;background:#0f172a;color:#e2e8f0;margin:10px 0}.vk-lcd.good{color:#4ade80}.vk-lcd.over{color:#f87171}.vk-meter{position:relative;height:14px;border-radius:9px;background:#8884;overflow:hidden}.vk-meter i{display:block;width:0;height:100%;background:linear-gradient(90deg,#0f766e,#22c55e);transition:width .15s}.vk-meter s{position:absolute;left:75%;top:0;bottom:0;width:3px;background:#f59e0b}.vk-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}.vk-row .btn{min-width:72px;min-height:46px}.vk-temp{display:block;text-align:center;font-size:18px;margin:12px 0}.vk-temp input{width:100%;height:40px}";document.head.appendChild(s);
})();
