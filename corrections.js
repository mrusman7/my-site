/* v67: notebook corrections using standard baking references. Each note records what the notebook said. */
(function(){
/* C[name]={o:time line, note:what changed, set:{ingredient:qty}, del:[ingredients], s:{stepIndex:[urdu,english,actions]}} */
var C={
"Cookies":{o:"170°C · 15-18 min · 40 g each",
 note:"Notebook mein eggs/vanilla ka step nahi tha: ab butter-sugar ke baad daale gaye hain. Mixing 15-20 min ki jagah 3-5 min, baking 20 min ki jagah 15-18 min.",
 s:{0:["Narm butter, icing sugar aur brown sugar ko 3-5 minute phentein jab tak halka aur creamy ho. Phir anday ek ek karke aur vanilla daal kar mix karein.","Beat soft butter, icing sugar and brown sugar for 3-5 minutes until light and creamy. Then beat in the eggs one at a time and the vanilla.",["whisk"]],
    2:["Butter wala mixture sookhi cheezon mein halka sa mix karein aur dough 20-25 minute fridge mein rakhein.","Fold the butter mixture into the dry ingredients and chill the dough for 20-25 minutes.",["mix","fridge"]],
    4:["170°C par 15-18 minute bake karein, jab kinare sunehre ho jayein.","Bake at 170°C for 15-18 minutes, until the edges are golden.",["oven"]]}},
"Simple Biscuits":{o:"170°C · 20-25 min",
 note:"Notebook mein 1 egg ka step nahi tha: ab butter-sugar ke baad daala gaya hai. Step mein baking soda likha tha jo list mein nahi: is recipe mein uski zaroorat nahi, hata diya.",
 s:{0:["Butter aur icing sugar halka hone tak phentein, phir anda daal kar mix karein.","Beat butter and icing sugar until light, then mix in the egg.",["whisk"]],
    1:["Flour aur namak daal kar sirf itna mix karein ke dough ban jaye.","Add flour and salt and mix only until a dough forms.",["mix"]]}},
"Cupcake":{o:"180°C · 18-22 min",set:{"Baking powder":"4 tsp"},del:["Baking soda"],
 note:"Notebook mein 5 tsp baking powder aur 3 tsp soda tha (bohat zyada, karwa/sabun jaisa zaiqa). 500 g flour ke liye 4 tsp baking powder, soda hata diya. Oil anday ke baad. 190°C 25 min ki jagah 180°C 18-22 min.",
 s:{1:["Anday ek ek karke daalein aur phentein, phir oil mix karein.","Add eggs one by one and beat, then mix in the oil.",["whisk"]],
    2:["Flour aur baking powder chhaan kar halke haath se fold karein.","Sift in flour and baking powder and fold gently.",["fold"]],
    3:["Cupcake moulds ko do tihai (2/3) bharein.","Fill the cupcake moulds two-thirds full.",["pour"]],
    4:["180°C par 18-22 minute bake karein, jab toothpick saaf nikle.","Bake at 180°C for 18-22 minutes, until a toothpick comes out clean.",["oven"]]}},
"Cream Cheese":{o:"85°C · then drain 1-2 hours in fridge",
 note:"Notebook mein '80°F' par ek ghanta ubalna aur 24 ghante kapray mein rakhna tha. Sahi: 85°C tak garam karein, vinegar choolha band karke, namak chhaanne ke baad; chhaan-na fridge mein.",
 s:{1:["Halki aanch par 85°C tak garam karein (bulbule banna shuru hon, tez ubaal nahi).","Heat gently to 85°C (small bubbles at the edge; do not boil hard).",["stove"]],
    2:["Choolha band karein, vinegar daal kar halka hilayein aur 10 minute chhorein jab tak phutkiyan ban jayein.","Turn off the heat, stir in the vinegar and leave 10 minutes until curds form.",["mix","wait"]],
    3:["Saaf kapray mein chhaan kar fridge mein 1-2 ghante rakhein.","Strain through a clean cloth and drain in the fridge for 1-2 hours.",["strain","fridge"]],
    4:["Namak daal kar smooth hone tak blend karein. Fridge mein rakhein aur chand din mein istemal karein.","Add salt and blend until smooth. Keep refrigerated and use within a few days.",["blend"]]}},
"Oatmeal Bread":{o:"180°C · 45 min",
 note:"Notebook mein baking powder ka step nahi tha: ab sookhi cheezon mein shamil hai.",
 s:{0:["Oatmeal peesein, flax seeds aur baking powder daal kar mix karein.","Grind the oatmeal and mix in the flax seeds and baking powder.",["blend","mix"]]}},
"Shortcrust Pastry":{o:"180°C · 15 min + 5 min",
 note:"Notebook mein sugar ka step nahi tha: meethe tart ke liye flour aur namak ke saath daalein.",
 s:{0:["Flour, namak (meethe tart ke liye sugar bhi) mein thanda butter ungliyon se rub karein jab tak bread crumbs jaisa ho.","Rub cold butter into the flour and salt (plus sugar for sweet tarts) until it looks like breadcrumbs.",["mix"]]}},
"Lemon Tarts":{o:"180°C · 20-25 min",
 note:"Notebook mein oven temperature nahi tha: 180°C. 15 minute par check karna shuru karein.",
 s:{3:["Dough se tarts banayein, fork se chhed karein aur 180°C par 20-25 minute sunehra hone tak bake karein (15 minute par check karein).","Shape the tarts, prick them and bake at 180°C for 20-25 minutes until golden (check from 15 minutes).",["shape","oven"]]}},
"Puff Pastry / Chicken Patties":{o:"200°C · 20-25 min",
 note:"Notebook mein oven temperature/time nahi tha: 200°C, 20-25 min (oven pehle garam). Rest room temperature ki jagah fridge mein, taake layers banein. Patties ki filling pehle paki aur thandi ho.",
 s:{3:["Bail kar fold karein aur 15-30 minute fridge mein rest dein. 3 dafa dohrayein, shape karein aur pehle se garam 200°C oven mein 20-25 minute bake karein.","Roll and fold, then rest 15-30 minutes in the fridge. Repeat 3 times, shape, and bake in a preheated 200°C oven for 20-25 minutes.",["roll","fridge","shape","oven"]],
    5:["Sesame: anda lagayein, til chhirkein, phir bake karein. Chicken patties mein paki aur thandi filling bharein.","Sesame: brush with egg, sprinkle sesame, then bake. For chicken patties use a cooked, cooled filling.",["deco"]]}},
"Cinnamon Roll":{o:"180°C · 20-25 min",
 note:"Notebook mein temperature/time nahi tha: 180°C, 20-25 min; beech ka roll andar se taqreeban 88°C.",
 s:{4:["Lagbhag double hone tak proof dein (30-45 minute), phir 180°C par 20-25 minute bake karein.","Proof until nearly doubled (30-45 minutes), then bake at 180°C for 20-25 minutes.",["proof","oven"]]}},
"Bread Pudding":{o:"175°C water bath · 45-60 min",
 note:"Notebook mein temperature/time nahi tha: 175°C, 45-60 min water bath; beech mein custard jam jaye (71°C).",
 s:{4:["Tray ko foil se dhaanpein, bari tray mein aadhi unchai tak garam pani daal kar 175°C par 45-60 minute bake karein jab tak beech jam jaye (71°C).","Cover with foil, stand it in a larger tray with hot water halfway up, and bake at 175°C for 45-60 minutes until the centre is set (71°C).",["wrap","steam_oven"]]}}
};

/* v70: second audit */
var GEL="Gelatine ko ubaalein nahi: thande pani mein 5 min phoolne dein, phir halka garam karke ghol lein (ubaalne se jamne ki taqat kam hoti hai).";
var gel=["Gelatine ko thande pani mein 5 minute phoolne dein, phir halka garam karke ghol lein (ubaalein nahi). Thora thanda karke cream mixture mein milayein.","Bloom the gelatine in cold water for 5 minutes, warm gently until dissolved (do not boil), cool slightly and fold into the cream mixture.",["soak","double"]];
var bake=function(t,m){return [t+"°C par "+m+" minute bake karein, jab toothpick saaf nikle.","Bake at "+t+"°C for "+m+" minutes, until a toothpick comes out clean.",["pour","oven"]];};
var lv={"Baking powder":"8 g","Baking soda":"4 g"},lvn="Notebook mein 15 g soda + 15 g baking powder tha (bohat zyada, karwa zaiqa): 4 g soda aur 8 g baking powder. ";
Object.assign(C,{
"Molten Lava Cake":{o:"220°C · 10-12 min",note:"Notebook mein 300°C tha (bohat zyada, ghar ke oven ke liye mumkin nahi): 220°C, 10-12 min. Kinare jam jayein, beech narm rahe.",
 s:{6:["Pehle se garam 220°C oven mein 10-12 minute bake karein: kinare jam jayein aur beech narm rahe.","Bake in a preheated 220°C oven for 10-12 minutes: edges set, centre soft.",["oven"]]}},
"Red Velvet Cake":{o:"175°C · 30-35 min",note:"Notebook mein 200°C par 45 min tha (cake jal ya sookh jata hai): 175°C, 30-35 min.",s:{5:bake(175,"30-35")}},
"Brownies":{o:"175°C · 35-40 min",set:lv,note:lvn+"Oven 200°C 45 min ki jagah 175°C 35-40 min.",s:{2:bake(175,"35-40")}},
"Chocolate Fudge Cake":{o:"175°C · 35-45 min",set:lv,note:lvn+"Oven 200°C ki jagah 175°C.",s:{3:bake(175,"35-45")}},
"Coffee Cake":{o:"175°C · 35-45 min",set:lv,note:lvn+"Oven 200°C ki jagah 175°C.",s:{3:bake(175,"35-45")}},
"Tea Cake":{o:"175°C · 40-45 min",set:{"Baking powder":"2 tsp","Baking soda":"1/4 tsp"},note:"200 g flour ke liye 1 tsp soda zyada tha: 1/4 tsp soda, 2 tsp baking powder. Oven 200°C ki jagah 175°C.",s:{4:bake(175,"40-45")}},
"Black Forest Cake":{o:"175°C · 30-35 min",note:"Notebook mein 200°C par 40-45 min tha: 175°C, 30-35 min.",s:{2:["Mix karke mould mein daalein aur 175°C par 30-35 minute bake karein.","Mix, pour into the mould and bake at 175°C for 30-35 minutes.",["pour","oven"]]}},
"Banana Bread":{o:"175°C · 50-60 min",note:"Notebook mein 200°C tha (upar se jalta, andar kacha): 175°C, 50-60 min.",s:{5:bake(175,"50-60")}},
"Plum Cake":{o:"180°C · 25-30 min",note:"Oil ka step nahi tha: anday ke saath. Oven 200°C ki jagah 180°C.",s:{2:["Anday, brown sugar aur oil jhaag-dar hone tak phentein.","Beat eggs, brown sugar and oil until fluffy.",["whisk"]],4:bake(180,"25-30")}},
"Cake Rusk":{o:"175°C · 35-40 min, phir slices 150°C · 15 min",set:{"Baking powder":"20 g","Baking soda":"3 g"},note:"25 g baking powder + 10 g soda bohat zyada tha: 20 g aur 3 g. Pehli baking 175°C, thanda karke slices kaatein, phir 150°C.",
 s:{4:["Tray par oil aur butter paper lagayein, 175°C par 35-40 minute bake karein aur thanda karein.","Line an oiled tray with butter paper, bake at 175°C for 35-40 minutes and cool.",["pour","oven","cool"]],5:["Slices kaatein aur 150°C par 15 minute dobara bake karein jab tak khasta hon.","Cut into slices and bake again at 150°C for 15 minutes until crisp.",["cut","oven"]]}},
"American / New York Cheese Cake":{o:"160°C water bath · 60-70 min",note:"Notebook mein 250°C 45 min tha (cheesecake phat jata hai): 160°C water bath, 60-70 min, phir raat bhar fridge.",
 s:{4:["Mould mein daalein, water bath mein 160°C par 60-70 minute bake karein (beech halka hile). Thanda karke raat bhar fridge mein rakhein.","Pour into the mould and bake in a water bath at 160°C for 60-70 minutes (centre still slightly wobbly). Cool, then chill overnight.",["pour","steam_oven","fridge"]]}},
"Frozen Cheese Cake":{note:"Biscuit base mein pighla butter milana likha nahi tha. "+GEL,s:{0:["Biscuits peesein, pighla butter milayein aur mould mein dabayein.","Crush the biscuits, mix with melted butter and press into the mould.",["blend","mix"]],4:gel}},
"White Angel Cake":{note:"Biscuit base mein pighla butter milana likha nahi tha. "+GEL+" Anday ki zardi wala mixture 71°C tak garam karein.",s:{0:["Biscuits peesein, pighla butter milayein aur mould mein dabayein.","Crush the biscuits, mix with melted butter and press into the mould.",["blend","mix"]],1:["Chocolate, egg yolks aur doodh double boiler par pighlayein aur 71°C tak garam karein.","Melt the chocolate with the egg yolks and milk over a double boiler, heating to 71°C.",["double"]],3:["Gelatine ko thande pani mein 5 minute phoolne dein, phir halka garam karke ghol lein (ubaalein nahi).","Bloom the gelatine in cold water for 5 minutes, then warm gently until dissolved (do not boil).",["soak","double"]]}},
"Mousse Cake":{note:GEL+" Zardi wala mixture 71°C tak garam karein.",s:{0:["Pehli paanch cheezein double boiler par pighlayein aur 71°C tak garam karein; smooth karne ke liye 100 g pani thora thora daalein.","Melt the first five ingredients over a double boiler, heating to 71°C; add 100 g water gradually to smooth.",["double","whisk"]],3:["Gelatine ko thande pani mein 5 minute phoolne dein, phir halka garam karke ghol lein (ubaalein nahi).","Bloom the gelatine in cold water for 5 minutes, then warm gently until dissolved (do not boil).",["soak","double"]]}},
"Waffles":{note:"Step mein baking soda tha jo list mein nahi (zaroorat nahi), hata diya. Oil doodh ke saath.",s:{0:["Icing sugar aur anday whisk karein, phir doodh aur oil daalein.","Whisk icing sugar and eggs, then add the milk and oil.",["whisk"]],1:["Alag bartan mein flour, baking powder aur namak mix karein.","In a separate bowl mix flour, baking powder and salt.",["mix"]]}},
"Coconut Biscuits":{note:"40 g flour ka step nahi tha: coconut ke saath.",s:{1:["Coconut powder aur flour daal kar mix karein.","Add the coconut powder and flour and mix.",["mix"]]}},
"Mushroom Sauce":{note:"Namak ka step nahi tha.",s:{2:["Stock, cream, Worcestershire, kali mirch aur namak daalein. 5 minute gaarha hone tak pakayein.","Add stock, cream, Worcestershire, pepper and salt. Simmer 5 minutes until thick.",["pour","stove"]]}},
"Bread Pudding":{o:C["Bread Pudding"].o,note:C["Bread Pudding"].note+" Kishmish bread ke saath.",s:Object.assign({1:["Bread ke slices kaat kar tray mein rakhein aur kishmish chhirkein.","Cut the bread into slices, arrange in the tray and scatter the raisins.",["cut","shape"]]},C["Bread Pudding"].s)},
"Simple / Garlic Bread":{o:"200-220°C · 20 min",note:"250°C bread ke liye zyada hai: 200-220°C.",s:{4:["200-220°C par 20 minute sunehra hone tak bake karein.","Bake at 200-220°C for 20 minutes until golden.",["oven"]]}},
"Three Milk Cake":{o:"175°C · 35-40 min",add:[["Flour","300 g"],["Baking powder","3 tsp"]],note:"Notebook mein flour hi nahi likha tha: andaza 300 g flour + 3 tsp baking powder (pehle chhota test batch banayein, teacher se confirm karein). Oven 175°C.",
 s:{0:["Sugar aur anday achi tarah phentein jab tak sugar ghul jaye, phir oil milayein. Flour aur baking powder chhaan kar fold karein.","Beat sugar and eggs until dissolved, mix in the oil, then fold in the sifted flour and baking powder.",["whisk","fold"]],1:bake(175,"35-40")}}
});
Object.assign(C,{
"Kunafa":{o:"200°C · 30-35 min",add:[["Butter (for kunafa dough)","150 g"]],note:"Notebook mein baking ka step, temperature aur time nahi tha: dough mein pighla butter milayein, 200°C par 30-35 min, phir garam kunafa par thanda sheera.",
 s:{3:["Kunafa dough mein pighla butter milayein. Tray mein dough, phir mixture, phir dough rakhein. Zyada na dabayein.","Mix melted butter into the kunafa dough. Layer dough, mixture, dough in the tray. Do not press too much.",["mix","shape"]],4:["200°C par 30-35 minute sunehra hone tak bake karein.","Bake at 200°C for 30-35 minutes until golden.",["oven"]],5:["Garam kunafa par thanda sheera daalein.","Pour the cooled syrup over the hot kunafa.",["pour"]]}},
"Churros":{o:"Fry 175-180°C · 3-4 min",set:{"Water":"700 g"},add:[["Oil for frying","as needed"]],note:"Notebook mein piping aur frying ke steps nahi the. 480 g flour ke liye 1 kg pani se batter bohat patla hota: 700 g (pehle test karein).",
 s:{3:["Batter ko star nozzle wale piping bag mein bharein.","Fill a piping bag fitted with a star nozzle.",["pipe"]],4:["175-180°C garam oil mein lambe churros pipe karein aur 3-4 minute sunehra hone tak talein. Sugar mein roll karein.","Pipe lengths into oil at 175-180°C and fry 3-4 minutes until golden. Roll in sugar.",["fryer","deco"]]}},
"Rafaello Cake":{o:"No bake · assembly",note:"Time line khali thi: sponge tayyar ho to sirf assemble karna hai.",s:{}}
});
function steps(n,base){var a=base.slice(),s=C[n].s;Object.keys(s).forEach(function(k){a[+k]=s[k];});return a;}
function notes(n,old){return ["Theek kiya gaya (standard baking reference): "+C[n].note].concat((old||[]).filter(function(x){return /^Food safety/.test(x);}));}
function bare(x){return x.split(":")[0];}
var chef=window.CHEF_DATA||[],done={};
chef.forEach(function(r){
  var c=C[r.n];if(!c||r.__fix67)return;r.__fix67=1;
  r.s=steps(r.n,r.s);done[r.n]=r.s;r.o=c.o||r.o;
  r.q=r.q.filter(function(x){return !(c.del||[]).some(function(d){return bare(x)===d;});}).map(function(x){var k=bare(x);return c.set&&c.set[k]?k+": "+c.set[k]:x;}).concat((c.add||[]).map(function(a){return a[0]+": "+a[1];}));
  var safe=(r.tip||"").match(/Food safety:[^.]*\.[^.]*\./g)||[];
  r.tip=notes(r.n).concat(safe).join(" ");
});
(window.RECIPES||[]).forEach(function(r){
  var c=C[r.n];if(!c||r.__fix67||!r.i)return;r.__fix67=1;
  var s=done[r.n]||steps(r.n,r.m.map(function(e,i){return [(r.u&&r.u.m&&r.u.m[i])||e,e,[]];}));
  r.m=s.map(function(x){return x[1];});if(r.u)r.u.m=s.map(function(x){return x[0];});
  r.i=r.i.filter(function(x){return (c.del||[]).indexOf(x[0])<0;}).map(function(x){return c.set&&c.set[x[0]]?[x[0],c.set[x[0]]]:x;}).concat(c.add||[]);
  r.o=c.o||r.o;r.fix=notes(r.n,r.fix);
});
})();
