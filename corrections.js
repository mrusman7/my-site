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
function steps(n,base){var a=base.slice(),s=C[n].s;Object.keys(s).forEach(function(k){a[+k]=s[k];});return a;}
function notes(n,old){return ["Theek kiya gaya (standard baking reference): "+C[n].note].concat((old||[]).filter(function(x){return /^Food safety/.test(x);}));}
function bare(x){return x.split(":")[0];}
var chef=window.CHEF_DATA||[],done={};
chef.forEach(function(r){
  var c=C[r.n];if(!c||r.__fix67)return;r.__fix67=1;
  r.s=steps(r.n,r.s);done[r.n]=r.s;r.o=c.o;
  r.q=r.q.filter(function(x){return !(c.del||[]).some(function(d){return bare(x)===d;});}).map(function(x){var k=bare(x);return c.set&&c.set[k]?k+": "+c.set[k]:x;});
  var safe=(r.tip||"").match(/Food safety:[^.]*\.[^.]*\./g)||[];
  r.tip=notes(r.n).concat(safe).join(" ");
});
(window.RECIPES||[]).forEach(function(r){
  var c=C[r.n];if(!c||r.__fix67||!r.i)return;r.__fix67=1;
  var s=done[r.n]||steps(r.n,r.m.map(function(e,i){return [(r.u&&r.u.m&&r.u.m[i])||e,e,[]];}));
  r.m=s.map(function(x){return x[1];});if(r.u)r.u.m=s.map(function(x){return x[0];});
  r.i=r.i.filter(function(x){return (c.del||[]).indexOf(x[0])<0;}).map(function(x){return c.set&&c.set[x[0]]?[x[0],c.set[x[0]]]:x;});
  r.o=c.o;r.fix=notes(r.n,r.fix);
});
})();
