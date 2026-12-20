/* Recipe Lab - mind map for every recipe (ingredients, method in order, key facts, tips) */
(function(){
"use strict";
var RL=window.RL,GM=RL.GM,esc=RL.esc,T=RL.T,L=RL.L;
function shortStep(t){
  t=String(t).replace(/\s+/g," ").trim();
  var m=t.match(/^.*?[.!?](?=\s|$)/),first=m?m[0]:t,more=m&&first.length<t.length;
  first=first.replace(/[.!?]+$/,"");
  if(first.length>58){var cut=first.slice(0,58),sp=cut.lastIndexOf(" ");first=(sp>20?cut.slice(0,sp):cut);more=true;}
  return first+(more?" …":"");
}
function chips(t){
  var out=[],seen={},re1=/\d+(?:\s*-\s*\d+)?\s*(?:min|minutes|hours?|hr)\b/gi,re2=/\d{2,3}\s*°C/g,x;
  while((x=re1.exec(t))!==null){var k=x[0].replace(/\s+/g," ");if(!seen[k]&&out.length<3){seen[k]=1;out.push("⏱ "+k);}}
  while((x=re2.exec(t))!==null){var k2=x[0].replace(/\s+/g,"");if(!seen[k2]&&out.length<4){seen[k2]=1;out.push("🌡️ "+k2);}}
  return out;
}
function cleanName(n){return String(n).replace(/\s*\(.*?\)\s*/g," ").replace(/\s+/g," ").trim();}
function chip(it,stepNo){
  var u=RL.uing(it[0]);
  return '<span class="mm-chip"><span class="mm-ic">'+window.ingredientIcon(it[0])+"</span><span><b>"+esc(cleanName(it[0]))+"</b>"+(RL.ST.lang!=="en"&&u?" <em>"+esc(u)+"</em>":"")+"<i>"+RL.qty(it[1])+"</i>"+(stepNo?'<u class="mm-sn">'+T("mm_step")+" "+stepNo+"</u>":"")+"</span></span>";
}
function sing(w){return w.replace(/ies$/,"y").replace(/(ch|sh|x|s)es$/,"$1").replace(/([^s])s$/,"$1");}
function norm(x){return x.toLowerCase().replace(/[^a-z ]/g," ").split(/\s+/).map(sing).join(" ");}
function words(n){return norm(cleanName(n)).replace(/\s+/g," ").trim();}
function stepIngs(text,items,all){
  var t=" "+norm(text)+" ",out=[],i,it,w,last;
  if(/\b(everything|all (the )?ingredients|all together)\b/i.test(text))return all.slice();
  if(/dry ingredients/i.test(text)){
    for(i=0;i<items.length;i++){if(/flour|powder|soda|salt|cocoa|starch|crumb|yeast|custard/i.test(items[i][0]))out.push(items[i]);}
  }
  for(i=0;i<items.length;i++){
    it=items[i];if(out.indexOf(it)>=0)continue;
    w=words(it[0]);if(!w)continue;
    last=w.split(" ").pop();
    if(t.indexOf(" "+w+" ")>=0||(last.length>=4&&!/^(sauce|powder|paste|flake|juice|seed|leaf|essence|colour|pepper|cube|stock)$/.test(last)&&t.indexOf(" "+last+" ")>=0))out.push(it);
  }
  return out;
}
RL.stepIngs=stepIngs;
/* every ingredient is tied to at least one step. Names found in the step text are exact;
   the rest are placed by group heading or by kind (soft = best place, not named in the notes) */
var CLS=[
 [/vanilla|essence|colour|color|juice|honey|syrup|improver|glucose|jam/i,/egg|beat|whisk|wet/i,/milk|mix|stir|add|cook|toss/i],
 [/salt|pepper|oregano|paprika|masala|chilli|chili|cumin|zeera|thyme|basil|powder|haldi|cinnamon|cardamom|clove|bay leaf|nutmeg|herb|mint|coriander|rosemary|parsley|spice|seasoning|chinese salt/i,/spice|masala|season|marinat/i,/mix|simmer|cook|add|toss|sprinkle|stir/i],
 [/vinegar|sauce|ketchup|mayo|mustard|worcestershire/i,/sauce|marinat|dressing|season/i,/mix|add|stir|cook|toss|spread|fill|top/i],
 [/flour|cocoa|yeast|baking|corn ?flour|starch|crumb|oats|custard|sugar/i,/dry|flour|sift/i,/mix|knead|add|coat|fold|beat/i],
 [/oil|ghee|butter|margarine/i,/oil|fry|saute|brush|grease|melt/i,/mix|add|cook/i]
];
var LATE=/cucumber|potato|lettuce|onion|tomato|capsicum|carrot|cabbage|bread|bun\b|buns|tortilla|slice|pickle|olive|jalapeno|bell pepper|fries|broccoli|beans|mushroom|cheese|chicken|beef|steak/i;
function firstStep(st,re,from){for(var i=from||0;i<st.length;i++){if(re.test(st[i].en))return i;}return -1;}
function lastStep(st,re){for(var i=st.length-1;i>=0;i--){if(re.test(st[i].en))return i;}return -1;}
var GEN_T=/^(sauce|ingredient|other|extra|main|base|mix)/;
RL.assignIngs=function(r){
  var st=RL.steps(r),items=[],grp=[],cur="",i,j;
  r.i.forEach(function(it){if(it[0]==="#"){cur=it[1];return;}items.push(it);grp.push(cur);});
  var per=st.map(function(){return [];}),soft=st.map(function(){return {};}),home=[];
  var done=items.map(function(){return -1;});
  if(st.length&&/^same (method|steps)/i.test(st[0].en)){
    items.forEach(function(it,k){per[0].push(k);soft[0][k]=1;done[k]=0;});
    return {st:st,items:items,per:per,soft:soft,home:done};
  }
  st.forEach(function(s,si){
    stepIngs(s.en,items,items).forEach(function(it){var k=items.indexOf(it);if(per[si].indexOf(k)<0)per[si].push(k);if(done[k]<0)done[k]=si;});
  });
  /* group heading restricts where a grouped ingredient is used (e.g. Fudge sauce vs Ganache) */
  items.forEach(function(it,k){
    var tw=grp[k]?norm(grp[k]).split(" ").filter(function(w){return w.length>3&&!GEN_T.test(w);}):[];
    if(!tw.length||done[k]<0||per.filter(function(p){return p.indexOf(k)>=0;}).length<2)return;
    var cand=[];
    st.forEach(function(s2,si){var t2=norm(s2.en);if(tw.some(function(w){return t2.indexOf(w.slice(0,6))>=0;}))cand.push(si);});
    if(!cand.length||cand.indexOf(done[k])>=0&&per.every(function(p,si){return p.indexOf(k)<0||cand.indexOf(si)>=0;}))return;
    var keep=cand.filter(function(si){return per[si].indexOf(k)>=0;});
    if(!keep.length)return;
    per.forEach(function(p,si){if(keep.indexOf(si)<0){
      var t3=norm(st[si].en),claimed=items.some(function(o,k2){var w2=grp[k2]&&grp[k2]!==grp[k]?norm(grp[k2]).split(" ").filter(function(w){return w.length>3&&!GEN_T.test(w);}):[];return w2.some(function(w){return t3.indexOf(w.slice(0,6))>=0;});});
      var x=p.indexOf(k);if(x>=0&&claimed)p.splice(x,1);}});
    if(per[done[k]].indexOf(k)<0){for(var q=0;q<per.length;q++){if(per[q].indexOf(k)>=0){done[k]=q;break;}}}
  });
  items.forEach(function(it,k){
    if(done[k]>=0)return;
    var si=-1,gt=grp[k]?norm(grp[k]).split(" ").filter(function(w){return w.length>3&&!GEN_T.test(w);}).reverse():[];
    for(j=0;j<gt.length&&si<0;j++){for(i=0;i<st.length;i++){if(norm(st[i].en).indexOf(gt[j])>=0){si=i;break;}}}
    if(si<0&&LATE.test(it[0]))si=lastStep(st,/fill|layer|spread|serve|top|assemble|roll|stuff|add/i);
    if(si<0){for(j=0;j<CLS.length&&si<0;j++){if(CLS[j][0].test(it[0])){si=firstStep(st,CLS[j][1]);if(si<0)si=firstStep(st,CLS[j][2]);}}}
    if(si<0)si=firstStep(st,/add|mix|combine|cook|stir/i);
    if(si<0)si=0;
    per[si].push(k);soft[si][k]=1;done[k]=si;
  });
  return {st:st,items:items,per:per,soft:soft,home:done};
};
function before(r){
  var o=r.o||"",m=o.match(/(\d{2,3})\s*°?C/),l=[];
  if(m)l.push(["🔥",{en:"Preheat the oven to "+m[1]+"°C now.",ur:"Oven ko abhi "+m[1]+"°C par garam karein."}]);
  else if(/\bfry\b/i.test(r.m.join(" "))&&r.g!=="cak")l.push(["🔥",{en:"Heat the oil only when you are ready to fry.",ur:"Tel tabhi garam karein jab talne ke liye tayyar hon."}]);
  l.push(["🧺",{en:"Weigh and measure every ingredient first (mise en place).",ur:"Pehle har cheez tol kar tayyar rakhein (mise en place)."}]);
  if(r.g==="cak"||r.g==="bis")l.push(["🧈",{en:"Butter and eggs at room temperature. Line or grease the tin.",ur:"Makhan aur anday room temperature par. Tin ko grease ya line karein."}]);
  if(r.g==="bre")l.push(["💧",{en:"Water should be lukewarm (about 35°C). Hot water kills yeast.",ur:"Pani halka gunguna (taqreeban 35°C) ho. Garam pani yeast ko mar deta hai."}]);
  if(r.g==="sau"||r.g==="mai"||r.g==="gri"||r.g==="sta")l.push(["🔪",{en:"Cut and prepare vegetables and meat before turning on the heat.",ur:"Chulha jalane se pehle sabzi aur gosht kaat kar rakhein."}]);
  return l;
}
var RD=[
 [/brownie/,"Edges set, centre soft. A skewer shows a few moist crumbs, not wet batter.","Kinaray jam jayein, beech naram. Skewer par chand geelay zarray hon, geela batter nahi."],
 [/lava/,"Edges firm, centre wobbles. Turn out and serve straight away.","Kinaray pakay hue, beech halka hilta hua. Foran ulta kar ke serve karein."],
 [/frozen cheese/,"Fully firm after freezing. It cuts cleanly with a hot knife.","Freeze ke baad poora sakht. Garam chhuri se saaf katta hai."],
 [/cheesecake/,"Edge set, centre still wobbles like jelly. It firms up fully in the fridge.","Kinaray jamay, beech abhi jelly ki tarah hilta hua. Fridge mein poora jam jata hai."],
 [/tiramisu|mousse/,"Set and holds a clean spoon cut after chilling. Do not serve warm.","Chill ke baad jam jaye aur chamach se saaf kate. Garam serve na karein."],
 [/creme caramel/,"Set with a slight wobble in the centre. Turns out whole with the caramel on top.","Beech mein halka hilta hua jama hua. Ulta karne par poora nikle aur caramel oopar ho."],
 [/panna/,"Gentle wobble. It holds its shape when turned out.","Halka hilta hua. Ulta karne par shakal qaim rahe."],
 [/croissant|puff pastry/,"Layers visible, deep golden, light and crisp. Do not open early.","Tahein nazar aayein, gehri sunehri, halka aur kurkuri. Jaldi na kholein."],
 [/choux|eclair/,"Puffed, deep golden and hollow inside. Cool in the oven with the door ajar so it does not collapse.","Phoola hua, gehra sunehri aur andar se khokhla. Oven mein darwaza khula chhor kar thanda karein."],
 [/shortcrust|tart/,"Pale golden and dry at the base. Cool before filling.","Halka sunehri aur neeche se khushk. Filling se pehle thanda karein."],
 [/biscotti/,"Dry and crisp after the second bake. Cool fully so it hardens.","Doosri bake ke baad khushk aur kurkuri. Poora thanda karein taake sakht ho."],
 [/shortbread/,"Pale golden, firm at the edges. Cut into fingers while warm.","Halka sunehri, kinaray pakay. Garam hone par fingers mein kaatein."],
 [/donut/,"Golden on both sides with a pale ring around the middle. Oil at 170-180°C. Cooked through, not raw inside.","Dono taraf sunehri, beech mein halka ring. Tel 170-180°C. Andar se pakka."],
 [/bun|roll|bread|focaccia/,"Deep golden crust. It sounds hollow when you tap the base.","Gehri sunehri parat. Neeche se thapthapane par khokhli awaaz aaye."],
 [/pizza dough/,"Dough doubled in size, smooth and elastic. Pizza base crisp at the edge, cheese bubbling.","Dough double ho, chikna aur lachkdar. Pizza ka kinara kurkura, cheese ubalta hua."],
 [/gum paste/,"Smooth, pliable, not sticky and not cracking. Keep it wrapped.","Chikna, lachkdar, na chipchipa na phatay. Lapet kar rakhein."],
 [/buttercream|frosting/,"Smooth, holds soft peaks, spreads easily. Not greasy or grainy.","Chikna, naram peaks banaye, aasani se lagay. Chikna ya daaneydar na ho."],
 [/caramel sauce/,"Deep amber, smooth after the cream. It thickens as it cools.","Gehra amber, cream ke baad chikna. Thanda hone par gaadha hota hai."],
 [/bechamel|alfredo|mushroom sauce|white sauce/,"Coats the back of a spoon, smooth, no raw flour taste.","Chamach ki peeth par chipke, chikna, kachay maide ka zaiqa na ho."],
 [/marinara|bbq|tomato sauce/,"Thick and glossy. Oil rims the edge and it no longer tastes raw.","Gaadha aur chamakdar. Kinaron par tel aaye aur kacha zaiqa na rahe."],
 [/garlic mayo/,"Smooth and creamy. Taste it after resting.","Chikni aur creamy. Rest ke baad taste karein."],
 [/cream cheese \(homemade\)/,"Thick and spreadable after straining. Keep it cold.","Chhanne ke baad gaadha aur lagane layak. Thanda rakhein."],
 [/soup/,"Hot, coats a spoon lightly, salt adjusted last.","Garam, chamach par halka chipke, namak aakhir mein theek karein."],
 [/biryani|pulao/,"Rice grains long, separate and fluffy. Chicken tender and the whole pot smells of spices.","Chawal lambay, alag alag aur phoolay hue. Chicken naram aur masalon ki khushbu."],
 [/karahi|butter chicken|steamed roast/,"Chicken tender, oil separates from the masala. Taste the salt last.","Chicken naram, masalay se tel alag ho. Namak aakhir mein taste karein."],
 [/nugget|fried chicken|zinger|wings|cordon|patties/,"Deep golden and crisp. Chicken is 74°C inside with clear juices.","Gehri sunehri aur kurkuri. Chicken andar se 74°C, ras saaf."],
 [/kabab|tikka/,"Charred at the edges, juicy inside, cooked through (74°C).","Kinaray halke jalay hue, andar se ras bhara, poora paka (74°C)."],
 [/lasagna|mac and cheese/,"Golden bubbling top. A knife goes in easily. Rest 10 minutes before cutting.","Oopar se sunehri aur ubalta hua. Chhuri aasani se jaye. Kaatne se pehle 10 minute rest."],
 [/pasta|fettuccine|spaghetti|chowmein|fried rice/,"Pasta or noodles al dente, not mushy. The sauce coats every strand.","Pasta ya noodles al dente, galay hue nahi. Sauce har dhaagay par lagi ho."],
 [/salad|coleslaw/,"Cold, crisp and lightly coated with dressing. Taste the salt and acid.","Thanda, kurkura aur dressing halki lagi hui. Namak aur khatas taste karein."],
 [/sandwich|wrap|shawarma|burger|steak|fries|wedges|philly/,"Hot, crisp outside, filling cooked through, cheese melted. Serve straight away.","Garam, bahar se kurkuri, filling poori pakki, cheese pighla hua. Foran serve karein."],
 [/seeds bar/,"Firm and golden. It crisps up as it cools. Cut when just warm.","Sakht aur sunehri. Thanda hone par kurkuri hoti hai. Halka garam ho to kaatein."],
 [/pizza chicken|marination/,"Chicken coated evenly and rested in the fridge. Cook until no pink remains.","Chicken par barabar lagi hui aur fridge mein rest ki hui. Gulabi rang khatam hone tak pakayein."]
];
function ready(r){
  var n=r.n.toLowerCase(),i;
  for(i=0;i<RD.length;i++){if(RD[i][0].test(n))return{en:RD[i][1],ur:RD[i][2]};}
  var g=r.g;
  if(g==="cak")return{en:"A skewer in the centre comes out clean. The top springs back when pressed.",ur:"Beech mein skewer saaf nikle. Oopar dabane par wapas ubhray."};
  if(g==="bis")return{en:"Edges are light golden. Biscuits firm up as they cool, so do not over-bake.",ur:"Kinaray halke sunehri hon. Thanday hone par sakht hotay hain, zyada na bake karein."};
  if(g==="bre")return{en:"Deep golden crust and cooked through inside.",ur:"Gehri sunehri parat aur andar se poora paka hua."};
  if(g==="sau")return{en:"Smooth, the right thickness, and tasted for salt.",ur:"Chikna, sahi gaadhapan aur namak taste kiya hua."};
  if(g==="sta")return{en:"Right temperature, well seasoned and tasted before serving.",ur:"Sahi temperature, theek masala aur serve se pehle taste kiya hua."};
  return{en:"Cooked through with clear juices (74°C inside). Taste and fix the salt last.",ur:"Poora paka hua, ras saaf (andar 74°C). Namak aakhir mein taste karein."};
}
var HARD={proof:1,caramel:1,dum:1,bloom:1,onebyone:1,fold:1,knead:1,rubin:1,slurry:1,whip:1};
var GEN={why:{en:"Each step sets up the next one, so do them in this order.",ur:"Har step agle step ki tayyari hai, is liye isi tarteeb se karein."},look:{en:"The result looks and feels like the step describes before you move on.",ur:"Agay barhne se pehle result waisa ho jaisa step mein likha hai."},avoid:{en:"Skipping ahead or guessing the time. Use the times and temperatures given.",ur:"Aagay nikal jana ya andaza lagana. Diye hue waqt aur temperature istemal karein."},key:"gen"};
RL.mindmap=function(r){
  var c=GM[r.g].c,groups=[],cur=null,n=0;
  r.i.forEach(function(it){
    if(it[0]==="#"){cur={t:it[1],items:[]};groups.push(cur);return;}
    if(!cur){cur={t:"",items:[]};groups.push(cur);}
    cur.items.push(it);n++;
  });
  var A=RL.assignIngs(r),st=A.st,mem=(RL.ST.mm&&RL.ST.mm[r.id])||{},hasSoft=false;
  var h='<h3>🧠 '+T("mm_title")+'</h3><p class="hint2">'+T("mm_tap")+'</p><div class="row wrap tight mm-tools"><button class="btn alt" data-act="mm-one">👆 '+T("mm_one")+'</button><button class="btn alt" data-act="mm-flow">🗺️ '+T("mm_flow")+'</button><button class="btn alt" data-act="mm-recall">🙈 '+T("mm_recall")+'</button></div><div class="mm" data-rid="'+r.id+'" style="--c:'+c+'">';
  h+='<div class="mm-root"><span class="mm-e">'+r.e+"</span><b>"+esc(r.n)+"</b><small>"+RL.rno(r)+" · "+esc(RL.gname(r.g))+"</small></div><div class=\"mm-trunk\">";
  h+='<div class="mm-br b0"><div class="mm-lab">🚦 '+T("mm_before")+"</div><ul class=\"mm-bf\">"+before(r).map(function(x){return "<li><span>"+x[0]+"</span><div>"+L(x[1].en,x[1].ur)+"</div></li>";}).join("")+"</ul></div>";
  var gi=-1;
  h+='<div class="mm-br b1"><div class="mm-lab">🧺 '+T("mm_ing")+' <span class="cnt">'+n+"</span></div>"+groups.map(function(g){
    return '<div class="mm-grp">'+(g.t?'<div class="mm-gt">'+esc(g.t)+"</div>":"")+'<div class="mm-chips">'+g.items.map(function(it){gi=A.items.indexOf(it);return chip(it,gi>=0&&A.home[gi]>=0?A.home[gi]+1:0);}).join("")+"</div></div>";
  }).join("")+"</div>";
  /* flow */
  h+='<div class="mm-br b2"><div class="mm-lab">🔢 '+T("mm_seq")+' <span class="cnt">'+st.length+'</span></div>';
  h+='<div class="mm-flowv">'+st.map(function(s,i){return '<button class="mm-fb" data-act="mm-flowgo" data-i="'+i+'"><b>'+(i+1)+'</b><span>'+L(shortStep(s.en),shortStep(s.ur))+"</span></button>"+(i<st.length-1?'<i class="mm-ar">▼</i>':"");}).join("")+"</div>";
  h+='<div class="mm-nav"><button class="btn alt" data-act="mm-prev">◀ '+T("exam_prev")+'</button><span class="mm-pos"></span><button class="btn" data-act="mm-next">'+T("exam_next")+' ▶</button></div>';
  h+='<ol class="mm-seq">'+st.map(function(s,i){
    var ch=chips(s.en).map(function(x){return '<span class="mm-tag">'+esc(x)+"</span>";}).join("");
    var g=RL.guide(s.en)||GEN,body="",star=/°C/.test(s.en)||HARD[g.key];
    var ks=A.per[i];
    if(ks.length&&ks.length<A.items.length+1||(ks.length&&A.items.length===ks.length&&ks.length<=3)){
      body+='<div class="mm-si"><b>🧺 '+T("mm_step_ings")+'</b><div class="mm-chips">'+ks.map(function(k){var it=A.items[k],sf=A.soft[i][k];if(sf)hasSoft=true;return '<span class="mm-mini'+(sf?" soft":"")+'"><b>'+esc(cleanName(it[0]))+"</b> <i>"+RL.qty(it[1])+"</i></span>";}).join("")+"</div></div>";
    }else if(ks.length){body+='<div class="mm-si"><b>🧺 '+T("mm_step_ings")+':</b> '+T("mm_all_ings")+"</div>";}
    body+='<div class="mm-g why"><b>💡 '+T("mm_why")+':</b> '+L(g.why.en,g.why.ur)+"</div>";
    body+='<div class="mm-g look"><b>👀 '+T("mm_look")+':</b> '+L(g.look.en,g.look.ur)+"</div>";
    body+='<div class="mm-g avoid"><b>⚠️ '+T("mm_avoid")+':</b> '+L(g.avoid.en,g.avoid.ur)+"</div>";
    if(g.extra)body+='<div class="mm-g look"><b>➕ </b>'+L(g.extra.en,g.extra.ur)+"</div>";
    var cls=(mem[i]===0?" weak":"")+(mem[i]===1?" good":"");
    return '<li id="mm'+r.id+'s'+i+'" data-act="mm-open" data-i="'+i+'" class="'+cls+'"><span class="mm-n">'+(i+1)+'</span><div class="mm-s"><div class="mm-text">'+L(s.en,s.ur)+"</div>"+(ch||star?'<div class="mm-tags">'+(star?'<span class="mm-tag star">⭐ '+T("mm_star")+"</span>":"")+ch+"</div>":"")+'<div class="mm-more">'+body+'</div><div class="mm-rate"><button class="btn alt" data-act="mm-rate" data-v="1" data-i="'+i+'">✅ '+T("mm_knew")+'</button><button class="btn alt" data-act="mm-rate" data-v="0" data-i="'+i+'">🔁 '+T("mm_forgot")+"</button></div></div></li>";
  }).join("")+"</ol>"+(hasSoft?'<p class="hint2 soft">'+T("mm_soft")+"</p>":"")+"</div>";
  var rd=ready(r);
  h+='<div class="mm-br b5"><div class="mm-lab">✅ '+T("mm_ready")+'</div><div class="mm-note tip">'+L(rd.en,rd.ur)+"</div></div>";
  var t1=r.o.split(" · ");
  h+='<div class="mm-br b3"><div class="mm-lab">🌡️ '+T("mm_facts")+'</div><div class="mm-chips"><span class="mm-tag big">🔥 '+esc(t1[0])+"</span>"+(t1[1]?'<span class="mm-tag big">⏱ '+esc(t1[1])+"</span>":"")+'<span class="mm-tag big">🍽 '+esc(r.y)+'</span><span class="mm-tag big">⏳ '+esc(RL.timeText(r.ti))+'</span><span class="mm-tag big">⭐ L'+r.lv+" "+esc(RL.lvname(r.lv))+"</span></div></div>";
  var tp=RL.tip(r),mk=RL.mist(r),fx=r.fix||[];
  if(tp||mk||fx.length){
    h+='<div class="mm-br b4"><div class="mm-lab">💡 '+T("mm_notes")+"</div>";
    if(tp)h+='<div class="mm-note tip"><b>💡 '+T("tip")+":</b> "+L(tp.en,tp.ur)+"</div>";
    if(mk)h+='<div class="mm-note mk"><b>⚠️ '+T("mistake")+":</b> "+L(mk.en,mk.ur)+"</div>";
    if(fx.length)h+='<div class="mm-note fx"><b>✏️ '+T("corrections")+":</b>"+fx.map(function(f){var m=f.match(/^WAS:\s*(.*?)\s*(?:→|->)\s*NOW:\s*(.*)$/);return m?'<div class="mm-fix"><span class="was">'+esc(m[1])+'</span><span class="now">'+esc(m[2])+"</span></div>":'<div class="mm-fix">'+esc(f)+"</div>";}).join("")+"</div>";
    h+="</div>";
  }
  return h+"</div></div>";
};
function M(){return document.querySelector("#modal .mm");}
function setCur(m,i){
  var li=m.querySelectorAll(".mm-seq li"),k;
  if(i<0)i=0;if(i>li.length-1)i=li.length-1;
  m.setAttribute("data-cur",i);
  for(k=0;k<li.length;k++){if(k===i)li[k].classList.add("cur");else li[k].classList.remove("cur");}
  var p=m.querySelector(".mm-pos");if(p)p.textContent=(i+1)+" / "+li.length;
}
RL.act["mm-one"]=function(el){
  var m=M();if(!m)return;var on=m.classList.toggle("one");el.classList.toggle("on",on);
  m.classList.remove("flow");if(on){setCur(m,0);m.classList.add("show-all");}
};
RL.act["mm-prev"]=function(){var m=M();if(m)setCur(m,(parseInt(m.getAttribute("data-cur"),10)||0)-1);};
RL.act["mm-next"]=function(){var m=M();if(m)setCur(m,(parseInt(m.getAttribute("data-cur"),10)||0)+1);};
RL.act["mm-flow"]=function(el){var m=M();if(!m)return;m.classList.remove("one");var on=m.classList.toggle("flow");el.classList.toggle("on",on);};
RL.act["mm-flowgo"]=function(el){
  var m=M();if(!m)return;m.classList.remove("flow");
  var i=parseInt(el.getAttribute("data-i"),10),li=m.querySelectorAll(".mm-seq li")[i],md=RL.$("modal");
  if(li&&md){md.scrollTop+=li.getBoundingClientRect().top-md.getBoundingClientRect().top-80;li.classList.add("pulse");setTimeout(function(){li.classList.remove("pulse");},1200);}
};
RL.act["mm-recall"]=function(el){
  var m=M();if(!m)return;
  var on=m.classList.toggle("recall");el.classList.toggle("on",on);
  m.classList.remove("one","flow");
  var x=m.querySelectorAll(".mm-seq li"),i;for(i=0;i<x.length;i++)x[i].classList.remove("show");
};
RL.act["mm-open"]=function(el){el.classList.toggle("show");};
RL.act["mm-rate"]=function(el){
  var m=M();if(!m)return;var rid=parseInt(m.getAttribute("data-rid"),10),i=parseInt(el.getAttribute("data-i"),10),v=parseInt(el.getAttribute("data-v"),10);
  var ST=RL.ST;ST.mm=ST.mm||{};ST.mm[rid]=ST.mm[rid]||{};ST.mm[rid][i]=v;RL.save();
  var li=el.closest?el.closest("li"):null;
  if(li){li.classList.remove("weak","good");li.classList.add(v?"good":"weak");li.classList.add("show");}
};
RL.act["mm-jump"]=function(){
  var m=RL.$("modal"),e=m&&m.querySelector(".mm");
  if(e)m.scrollTop+=e.getBoundingClientRect().top-m.getBoundingClientRect().top-70;
};
})();
