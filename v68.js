/* v68: clickable colourful badges + Chef Tools (mistake doctor, recipe scaler, substitutes). */
(function(){
var css=document.createElement("style");css.textContent=
".badges .bdg{border:0;cursor:pointer;color:#fff;background:linear-gradient(145deg,var(--c1),var(--c2));min-height:122px;font:700 12px/1.3 inherit;font-family:inherit;text-shadow:0 1px 2px rgba(0,0,0,.45);transition:transform .2s}"+
".badges .bdg:hover,.badges .bdg:focus-visible{transform:translateY(-4px) scale(1.03)}.badges .bdg:active{transform:scale(.96)}"+
".badges .bdg small{color:#fff}.badges .bdg.off i{filter:none;opacity:1}.badges .bdg i{font-size:34px;animation:bb 2.6s ease-in-out infinite}"+
".bbar{display:block;height:7px;margin:6px 4px 3px;border-radius:9px;background:rgba(0,0,0,.25);overflow:hidden}.bbar b{display:block;height:100%;background:#fff;border-radius:9px}"+
"@keyframes bb{50%{transform:translateY(-4px) rotate(6deg)}}"+
".ctools{margin:18px 0}.ctools .tg{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}@media(min-width:700px){.ctools .tg{grid-template-columns:repeat(5,1fr)}}@media(max-width:699px){.ctools .tg button:last-child{grid-column:1/-1}}"+
".ctools button{align-self:stretch;height:100%;border:0;border-radius:20px;padding:14px 6px;color:#fff;font-weight:700;font-family:inherit;cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,.45);box-shadow:0 8px 18px rgba(60,20,80,.18)}.ctools i{display:block;font-size:32px;font-style:normal}"+
".tmod{position:fixed;inset:0;z-index:200;background:rgba(20,8,30,.6);display:flex;align-items:flex-end;justify-content:center}"+
".tbox{background:var(--card);color:var(--ink);width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px 16px calc(24px + env(safe-area-inset-bottom))}"+
"@media(min-width:700px){.tmod{align-items:center}.tbox{border-radius:24px}}"+
".tbox .tx{float:right;border:0;background:var(--bg2);color:var(--ink);border-radius:50%;width:40px;height:40px;font-size:18px;cursor:pointer}"+
".tbox details{margin:8px 0;border:1px solid var(--line);border-radius:14px;padding:10px 12px}.tbox summary{font-weight:700;cursor:pointer;min-height:28px}"+
".tbox select,.tbox input{width:100%;min-height:44px;margin:6px 0;padding:8px;border-radius:12px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);font:inherit}"+
".tbox table{width:100%;border-collapse:collapse}.tbox td{padding:7px 4px;border-bottom:1px solid var(--line)}.tbox .go{display:block;width:100%;min-height:46px;margin-top:12px;border:0;border-radius:14px;background:linear-gradient(135deg,#e11d74,#7c3aed);color:#fff;font-weight:700;cursor:pointer}"+
"@media(prefers-reduced-motion:reduce){.badges .bdg i{animation:none}}";
document.head.appendChild(css);
function L(en,ur){return window.RL&&RL.ST&&RL.ST.lang==="en"?en:ur;}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";";});}
var mod;
function shut(){if(mod){mod.remove();mod=null;}}
function open(title,html){shut();mod=document.createElement("div");mod.className="tmod";
  mod.innerHTML="<div class='tbox' role='dialog' aria-modal='true' aria-label='"+esc(title)+"'><button type='button' class='tx' aria-label='Close'>✕</button><h2>"+title+"</h2>"+html+"</div>";
  mod.onclick=function(e){if(e.target===mod||e.target.classList.contains("tx"))shut();};
  document.body.appendChild(mod);mod.querySelector(".tx").focus();return mod;}
document.addEventListener("keydown",function(e){if(e.key==="Escape")shut();});

/* ---- mistake doctor: [problem, [cause -> fix]] ---- */
var D=[
["🎂 Cake beech se baith gaya",["Kam bake hua: toothpick saaf nikalne tak pakayein.","Oven jaldi khola: pehle 3/4 waqt tak darwaza na kholein.","Baking powder/soda zyada: naap kar, level chamach lein."]],
["🧱 Cake sakht ya bhaari hai",["Flour daalne ke baad zyada phenta: halke haath se sirf milne tak fold karein.","Flour zyada: chamach se cup bhar kar level karein, ya weigh karein.","Baking powder purana: garam pani mein daal kar check karein, bulbule banne chahiye."]],
["🌋 Cake upar se phat gaya / dome bana",["Oven zyada garam: temperature 10-20°C kam karein aur oven thermometer se check karein.","Tray bohat upar: beech wali shelf use karein."]],
["🍪 Cookies phail gayin",["Butter bohat narm ya pighla: dough 30 min thanda karein.","Garam tray par rakhin: tray thandi honi chahiye.","Flour kam: weigh karke daalein."]],
["🪨 Cookies sakht ho gayin",["Zyada bake: kinare sunehre hote hi nikaal lein, tray par thandi hote hue bhi pakti hain.","Flour zyada: naap dobara check karein."]],
["🍞 Bread nahi phooli",["Yeast mari hui: garam (38-43°C) pani aur chutki sugar mein 10 min check karein; jhaag banni chahiye.","Liquid bohat garam: yeast mar jati hai.","Proof kam: taqreeban double hone tak dein."]],
["🧊 Bread andar se kachi",["Bake time kam: andar 88-96°C tak pakayein.","Oven bohat garam: bahar jaldi rang, andar kacha. Temperature kam karein, time barhayein."]],
["🥐 Puff pastry ki tehein nahi bani",["Butter/margarine pighal gaya: har fold ke beech fridge mein rest dein.","Oven thanda: pehle se 200°C garam karein."]],
["🥧 Tart ya pie ka bottom geela",["Blind bake karein (weights ke saath).","Garam ya zyada paani wali filling na bharein."]],
["🍮 Custard phat gaya (curdle)",["Aanch tez: halki aanch ya water bath use karein.","Garam doodh anday mein thora thora milayein aur phentte rahein."]],
["☁️ Cream whip nahi hui",["Cream, bowl aur beaters thande karein.","Cream mein fat kam: whipping cream use karein."]],
["🍫 Chocolate jam kar sakht/daanedar ho gayi",["Pani ya bhaap lag gayi: bowl bilkul sookha rakhein.","Zyada garam: double boiler par halki aanch par pighlayein."]]];
var DE=[
["🎂 Cake sank in the middle",["Under-baked: bake until a toothpick comes out clean.","Oven opened early: keep the door shut for the first three quarters of the time.","Too much baking powder or soda: measure level spoons."]],
["🧱 Cake is hard or heavy",["Over-mixed after adding flour: fold gently, only until combined.","Too much flour: spoon into the cup and level it, or weigh it.","Old baking powder: drop some in hot water, it should bubble."]],
["🌋 Cake cracked or domed",["Oven too hot: lower by 10-20°C and check with an oven thermometer.","Tin too high: use the middle shelf."]],
["🍪 Cookies spread too much",["Butter too soft or melted: chill the dough 30 minutes.","Put on a hot tray: use a cool tray.","Too little flour: weigh it."]],
["🪨 Cookies are hard",["Over-baked: take them out when the edges turn golden; they keep cooking on the tray.","Too much flour: check your measuring."]],
["🍞 Bread did not rise",["Dead yeast: test in warm (38-43°C) water with a pinch of sugar for 10 minutes; it should foam.","Liquid too hot: it kills the yeast.","Not proofed enough: let it roughly double."]],
["🧊 Bread is raw inside",["Baked too short: the centre should reach 88-96°C.","Oven too hot: outside browns first. Lower the heat and bake longer."]],
["🥐 Puff pastry has no layers",["Butter or margarine melted: chill between folds.","Oven too cool: preheat fully to 200°C."]],
["🥧 Tart or pie bottom is soggy",["Blind bake with weights.","Do not pour in a hot or watery filling."]],
["🍮 Custard curdled",["Heat too high: use low heat or a water bath.","Add hot milk to eggs a little at a time while whisking."]],
["☁️ Cream will not whip",["Chill the cream, bowl and beaters.","Too little fat: use whipping cream."]],
["🍫 Chocolate turned stiff or grainy",["Water or steam got in: keep the bowl completely dry.","Too hot: melt gently over a double boiler."]]];
function doctor(){open(L("🩺 What went wrong?","🩺 Kya kharab hua?"),"<p>"+L("Pick the problem to see causes and fixes.","Masla chunein, wajah aur hal dekhein.")+"</p>"+L(DE,D).map(function(d){return "<details><summary>"+d[0]+"</summary><ul>"+d[1].map(function(t){return "<li>"+t+"</li>";}).join("")+"</ul></details>";}).join(""));}

/* ---- substitutes ---- */
var S=[["Buttermilk 1 cup","1 tbsp lemon juice ya sirka + doodh se cup poora karein, 5-10 min rakhein."],
["Egg 1 (cake / muffin mein)","1/4 cup (60 g) dahi. Sponge cake aur meringue mein kaam nahi karega."],
["Baking powder 1 tsp","1/4 tsp baking soda + 1/2 tsp cream of tartar."],
["Cake flour 1 cup","1 cup maida se 2 tbsp nikaal kar 2 tbsp cornflour daalein, achi tarah chhaanein."],
["Brown sugar 1 cup","1 cup sugar + 1 tbsp molasses (ya gur ka sheera)."],
["Icing sugar 1 cup","1 cup sugar + 1 tsp cornflour, bareek grind karein."],
["Butter 100 g","Taqreeban 80 g oil (cake mein). Puff pastry aur cookies mein nateeja badal jayega."],
["Self-raising flour 1 cup","1 cup maida + 1.5 tsp baking powder + chutki namak."]];
var SE=[["Buttermilk 1 cup","1 tbsp lemon juice or vinegar, top up to 1 cup with milk, rest 5-10 minutes."],
["1 egg (cake / muffins)","1/4 cup (60 g) yogurt. Not for sponge cake or meringue."],
["Baking powder 1 tsp","1/4 tsp baking soda + 1/2 tsp cream of tartar."],
["Cake flour 1 cup","Take 2 tbsp out of 1 cup plain flour, add 2 tbsp cornflour, sift well."],
["Brown sugar 1 cup","1 cup sugar + 1 tbsp molasses (or jaggery syrup)."],
["Icing sugar 1 cup","1 cup sugar + 1 tsp cornflour, ground fine."],
["Butter 100 g","About 80 g oil (in cakes). Puff pastry and cookies will turn out differently."],
["Self-raising flour 1 cup","1 cup plain flour + 1.5 tsp baking powder + a pinch of salt."]];
function subs(){open(L("🔁 Substitutes","🔁 Cheez nahi hai? Badal"),"<table>"+L(SE,S).map(function(s){return "<tr><td><b>"+s[0]+"</b></td><td>"+s[1]+"</td></tr>";}).join("")+"</table>");}

/* ---- scaler ---- */
function num(x){var p=x.split("/");return p.length>1?p[0]/p[1]:+x;}
function fmt(n){return String(Math.round(n*100)/100);}
function scale(q,f){
  var m=String(q).match(/^\s*(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.?\d+)(?:\s*-\s*(\d*\.?\d+))?(.*)$/);
  if(!m)return q;
  var a=m[1].split(/\s+/).reduce(function(t,x){return t+num(x);},0);
  return fmt(a*f)+(m[2]?"-"+fmt(m[2]*f):"")+m[3];
}
window.RL_scale=scale;
function scaler(){
  var R=(window.RECIPES||[]).filter(function(r){return r.i;}).slice().sort(function(a,b){return a.n.localeCompare(b.n);});
  var box=open("⚖️ Recipe scaler","<p>"+L("Change the quantities to match your order.","Order ke hisaab se miqdaar badlein.")+"</p><label>Recipe<select id='sr'>"+R.map(function(r,i){return "<option value='"+i+"'>"+esc(r.n)+"</option>";}).join("")+"</select></label><label>"+L("Multiply by (0.5 = half, 2 = double)","Kitne guna? (0.5 = aadhi, 2 = double)")+"<input id='sf' type='number' min='0.25' max='20' step='0.25' value='2' inputmode='decimal'></label><div id='so'></div>");
  function draw(){var r=R[box.querySelector("#sr").value],f=+box.querySelector("#sf").value,o=box.querySelector("#so");
    if(!(f>0)){o.innerHTML="<p>"+L("Enter a number above 0.","0 se bara number likhein.")+"</p>";return;}
    o.innerHTML="<table>"+r.i.map(function(x){return x[0]==="#"?"<tr><td colspan='2'><b>"+esc(x[1])+"</b></td></tr>":"<tr><td>"+esc(x[0])+"</td><td><b>"+esc(scale(x[1],f))+"</b></td></tr>";}).join("")+"</table><p><small>"+L("Oven temperature stays the same. Bake time does not multiply: check by tin size. Yeast and baking powder may behave differently in large batches, so test first.","Oven temperature wahi rahega. Bake time seedha guna nahi hota: tray/tin ke size ke mutabiq check karte rahein. Yeast aur baking powder bari miqdaar mein thora alag ho sakta hai, pehle test batch banayein.")+"</small></p>";}
  box.querySelector("#sr").onchange=draw;box.querySelector("#sf").oninput=draw;draw();
}
/* ---- practice diary (saved only on this device) ---- */
var DK="rl_diary1";
function dload(){try{var a=JSON.parse(localStorage.getItem(DK));return Array.isArray(a)?a:[];}catch(e){return [];}}
function dsave(a){try{localStorage.setItem(DK,JSON.stringify(a));return true;}catch(e){return false;}}
function shrink(file,done){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var f=Math.min(1,520/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*f);c.height=Math.round(im.height*f);c.getContext("2d").drawImage(im,0,0,c.width,c.height);done(c.toDataURL("image/jpeg",.7));};im.onerror=function(){done("");};im.src=r.result;};r.onerror=function(){done("");};r.readAsDataURL(file);}
function diary(){
  var names=(window.RECIPES||[]).filter(function(r){return r.i;}).map(function(r){return r.n;}).sort();
  var box=open("📔 Practice diary","<p>"+L("Note what you made, what went well and what to improve. Saved only on this device.","Jo banaya woh likhein: kya acha hua, kya agli dafa behtar karna hai. Yeh sirf isi phone/computer mein save hota hai.")+"</p>"+
    "<label>Recipe<select id='dr'>"+names.map(function(n){return "<option>"+esc(n)+"</option>";}).join("")+"</select></label>"+
    "<label>"+L("Result","Nateeja")+"<select id='ds'><option value='5'>⭐⭐⭐⭐⭐ "+L("Excellent","Behtareen")+"</option><option value='4'>⭐⭐⭐⭐ "+L("Good","Acha")+"</option><option value='3' selected>⭐⭐⭐ "+L("Okay","Theek")+"</option><option value='2'>⭐⭐ "+L("Weak","Kamzor")+"</option><option value='1'>⭐ "+L("Poor","Kharab")+"</option></select></label>"+
    "<label>Notes<input id='dn' type='text' maxlength='300' placeholder='"+L("e.g. cake was a bit hard","e.g. cake thora sakht tha")+"'></label>"+
    "<label>Photo (optional)<input id='dp' type='file' accept='image/*'></label><button type='button' class='go' id='dadd'>"+L("➕ Save to diary","➕ Diary mein save karein")+"</button><p id='dm' role='status'></p><div id='dl'></div>");
  var q=function(s){return box.querySelector(s);};
  function draw(){var a=dload();q("#dl").innerHTML="<h3>"+a.length+" entries</h3>"+a.map(function(e,i){return "<details"+(i?"":" open")+"><summary>"+esc(e.r)+" · "+"⭐".repeat(Math.max(1,Math.min(5,+e.s||1)))+" · "+esc(e.d)+"</summary>"+(e.n?"<p>"+esc(e.n)+"</p>":"")+(/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(e.p)?"<img alt='' src='"+e.p+"' style='max-width:100%;border-radius:12px'>":"")+"<button type='button' class='go' data-del='"+i+"'>🗑️ Delete</button></details>";}).join("");}
  q("#dl").onclick=function(ev){var b=ev.target.closest("[data-del]");if(!b||!confirm(L("Delete this entry?","Yeh entry delete karein?")))return;var a=dload();a.splice(+b.dataset.del,1);dsave(a);draw();};
  q("#dadd").onclick=function(){var f=q("#dp").files[0],btn=q("#dadd");btn.disabled=true;
    function add(p){var a=dload();a.unshift({r:q("#dr").value,s:q("#ds").value,n:q("#dn").value.trim(),p:p,d:new Date().toLocaleDateString("en-GB")});
      var ok=dsave(a);q("#dm").textContent=ok?L("✅ Saved.","✅ Save ho gaya."):L("Storage is full: delete an old photo entry or save without a photo.","Jagah bhar gayi hai: purani photo wali entry delete karein ya bina photo ke save karein.");
      if(ok){q("#dn").value="";q("#dp").value="";}btn.disabled=false;draw();}
    if(f)shrink(f,add);else add("");};
  draw();
}
/* ---- shopping list ---- */
var SK="rl_shop1";
function sload(){try{var a=JSON.parse(localStorage.getItem(SK));return Array.isArray(a)?a:[];}catch(e){return [];}}
function merge(items){
  var U={g:["g",1],gram:["g",1],grams:["g",1],kg:["g",1000],ml:["ml",1],l:["ml",1000],litre:["ml",1000],liter:["ml",1000],tsp:["tsp",1],tbsp:["tbsp",1],cup:["cup",1],cups:["cup",1]},sum={},order=[];
  items.forEach(function(it){
    var name=it.n.trim(),raw=String(it.q).replace(/\(.*?\)/g,"").trim(),m=raw.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.?\d+)(?:\s*-\s*(\d+\/\d+|\d*\.?\d+))?\s*(.*)$/),v=null,u=raw;
    if(m){v=(m[2]?[m[2]]:m[1].split(/\s+/)).reduce(function(t,x){return t+num(x);},0)*it.f;var w=m[3].trim().toLowerCase(),c=U[w];u=c?c[0]:w;if(c)v*=c[1];}
    var k=name.toLowerCase()+"|"+(v===null?"~"+u.toLowerCase():u);
    if(!sum[k]){sum[k]={n:name,u:u,v:v};order.push(k);}else if(v!==null)sum[k].v+=v;
  });
  return order.sort().map(function(k){var x=sum[k],q=x.u;
    if(x.v!==null){var v=x.v;q=x.u;if((x.u==="g"||x.u==="ml")&&v>=1000){v/=1000;q=x.u==="g"?"kg":"litre";}q=fmt(v)+(q?" "+q:"");}
    return {n:x.n,q:q};});
}
window.RL_merge=merge;
function shop(){
  var R=(window.RECIPES||[]).filter(function(r){return r.i;}).slice().sort(function(a,b){return a.n.localeCompare(b.n);});
  var box=open(L("🛒 Shopping list","🛒 Kharidari ki list"),"<p>"+L("Add the recipes you plan to make; the ingredients are added up.","Jo recipes banani hain add karein; saman khud jama ho jayega.")+"</p><label>Recipe<select id='kr'>"+R.map(function(r){return "<option>"+esc(r.n)+"</option>";}).join("")+"</select></label><label>"+L("How many times?","Kitne guna?")+"<input id='kf' type='number' min='0.25' max='20' step='0.25' value='1'></label><button type='button' class='go' id='ka'>"+L("➕ Add to list","➕ List mein daalein")+"</button><div id='ko'></div>");
  var q=function(s){return box.querySelector(s);};
  function save(a){try{localStorage.setItem(SK,JSON.stringify(a));}catch(e){}}
  var plan=sload();
  function draw(){
    var items=[];plan.forEach(function(p){var r=R.filter(function(x){return x.n===p.n;})[0];if(r)r.i.forEach(function(i){if(i[0]!=="#")items.push({n:i[0],q:i[1],f:+p.f||1});});});
    var list=merge(items);
    q("#ko").innerHTML=!plan.length?"<p>"+L("The list is empty.","List khali hai.")+"</p>":"<p>"+plan.map(function(p,i){return "<button type='button' data-x='"+i+"' style='margin:3px;min-height:36px;border-radius:18px;border:1px solid var(--line);background:var(--bg2);color:var(--ink)'>"+esc(p.n)+" × "+fmt(+p.f)+" ✕</button>";}).join("")+"</p><table>"+list.map(function(x){return "<tr><td><label><input type='checkbox' style='width:auto;min-height:0;margin-right:8px'>"+esc(x.n)+"</label></td><td><b>"+esc(x.q)+"</b></td></tr>";}).join("")+"</table><a class='go' style='text-align:center;line-height:46px;text-decoration:none' target='_blank' rel='noopener' href='https://wa.me/?text="+encodeURIComponent(L("Shopping list","Kharidari list")+":\n"+list.map(function(x){return "• "+x.n+": "+x.q;}).join("\n"))+"'>"+L("Send on WhatsApp","WhatsApp par bhejein")+"</a>";
  }
  q("#ka").onclick=function(){var f=+q("#kf").value;if(!(f>0))return;plan.push({n:q("#kr").value,f:f});save(plan);draw();};
  q("#ko").onclick=function(e){var b=e.target.closest("[data-x]");if(!b)return;plan.splice(+b.dataset.x,1);save(plan);draw();};
  draw();
}
window.RL_tools={shop:shop,doctor:doctor,scaler:scaler,subs:subs,diary:diary};
var T=[["doctor","🩺",["What went wrong?","Kya kharab hua?"],"#be185d","#7c3aed",doctor],["scaler","⚖️",["Recipe scaler","Recipe scaler"],"#0f766e","#2563eb",scaler],["subs","🔁",["Substitutes","Cheez ka badal"],"#c2410c","#b91c1c",subs],["diary","📔",["Practice diary","Practice diary"],"#4338ca","#166534",diary],["shop","🛒",["Shopping list","Kharidari list"],"#0f766e","#be185d",shop]];

/* ---- badges ---- */
var COL=[["#b45309","#dc2626"],["#be185d","#7c3aed"],["#a16207","#c2410c"],["#dc2626","#9d174d"],["#1d4ed8","#6d28d9"],["#0f766e","#166534"]];
var HOW=[["Chef Guru game mein koi ek dish poori banayein.","chef"],["Chef Guru game mein 5 mukhtalif dishes poori karein.","chef"],["Chef Guru game mein 25 dishes poori karein.","chef"],["Lagataar 3 din practice karein.","practice"],["Quiz aur practice se 100 XP jama karein.","practice"],["Quiz aur practice se 1000 XP jama karein.","practice"]];
function badge(el,i){var name=el.dataset.n,c=el.dataset.c,h=HOW[i];
  var HE=["Finish any one dish in the Chef Guru game.","Finish 5 different dishes in the Chef Guru game.","Finish 25 dishes in the Chef Guru game.","Practise 3 days in a row.","Earn 100 XP from quizzes and practice.","Earn 1000 XP from quizzes and practice."];
  var m=open(el.querySelector("i").textContent+" "+name,"<p>"+L(HE[i],h[0])+"</p><p><b>"+c+"</b> "+(el.classList.contains("off")?L("— not yet earned.","— abhi baqi hai."):L("— congratulations, badge earned! 🎉","— mubarak ho, badge mil gaya! 🎉"))+"</p><button type='button' class='go'>"+(h[1]==="chef"?L("👨‍🍳 Open the game","👨‍🍳 Game kholein"):L("🎯 Start practice","🎯 Practice shuru karein"))+"</button>");
  m.querySelector(".go").onclick=function(){shut();if(h[1]==="chef")location.href="chef.html";else window.RL.go("practice");};}
function deco(){
  var RL=window.RL;if(!RL)return;
  [].forEach.call(document.querySelectorAll(".badges .bdg"),function(d,i){
    if(d.dataset.n)return;
    var sm=d.querySelector("small"),p=sm.textContent.split("/");
    d.dataset.n=d.childNodes[1].textContent;d.dataset.c=sm.textContent;
    d.style.setProperty("--c1",COL[i][0]);d.style.setProperty("--c2",COL[i][1]);
    var bar=document.createElement("span");bar.className="bbar";bar.innerHTML="<b style='width:"+Math.round(100*p[0]/p[1])+"%'></b>";d.insertBefore(bar,sm);
    d.setAttribute("role","button");d.tabIndex=0;
    d.onclick=function(){badge(d,i);};d.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();badge(d,i);}};
  });
  var v=document.querySelector("main")||document.getElementById("view");
  var ft=v&&v.querySelector(".brandfoot"),bx=v&&v.querySelector(".badges");
  if(ft&&bx&&(ft.compareDocumentPosition(bx)&4))ft.parentNode.insertBefore(bx,ft);
  if(v&&RL.UI.view==="home"&&!v.querySelector(".ctools")){
    var s=document.createElement("section");s.className="ctools";
    s.innerHTML="<h3>🧰 Chef tools</h3><div class='tg'>"+T.map(function(t){return "<button type='button' data-k='"+t[0]+"' style='background:linear-gradient(145deg,"+t[3]+","+t[4]+")'><i>"+t[1]+"</i>"+L(t[2][0],t[2][1])+"</button>";}).join("")+"</div>";
    s.onclick=function(e){var b=e.target.closest("button");if(b)window.RL_tools[b.dataset.k]();};
    var bd=v.querySelector(".badges"),at=bd||ft;if(at)at.parentNode.insertBefore(s,at);else v.appendChild(s);
  }
}
function start(){var m=document.querySelector("main")||document.getElementById("view")||document.body,q;
  new MutationObserver(function(){clearTimeout(q);q=setTimeout(deco,30);}).observe(m,{childList:true,subtree:true});deco();setTimeout(deco,900);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
