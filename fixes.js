/* Recipe Lab - accuracy fixes applied on top of the notebook data (kept in one place so every change is easy to see) */
(function(){
"use strict";
var R=window.RECIPES;if(!R)return;
function by(id){for(var i=0;i<R.length;i++){if(R[i].id===id)return R[i];}return null;}
function ensureU(r){if(!r.u)r.u={};if(!r.u.m)r.u.m=r.m.slice();while(r.u.m.length<r.m.length)r.u.m.push(r.m[r.u.m.length]);}
function addStep(id,en,ur){var r=by(id);if(!r)return;ensureU(r);r.m.push(en);r.u.m.push(ur);}
function extend(id,idx,en,ur){var r=by(id);if(!r)return;ensureU(r);r.m[idx]+=en;r.u.m[idx]+=ur;}
function addIng(id,items,afterName){
  var r=by(id);if(!r)return;
  if(afterName){for(var i=0;i<r.i.length;i++){if(r.i[i][0]===afterName){Array.prototype.splice.apply(r.i,[i+1,0].concat(items));return;}}}
  r.i=r.i.concat(items);
}
function fix(id,s){var r=by(id);if(!r)return;r.fix=(r.fix||[]).concat([s]);}
/* 1. bake steps that name no temperature: add the oven line from the recipe card */
R.forEach(function(r){
  if(!/^\d{2,3}(-\d{2,3})?\s*°C/.test(r.o||""))return;
  var any=r.m.some(function(s){return /°C/.test(s);});if(any)return;
  var p=r.o.split(" · "),t=p[0],tm=p[1];if(!tm||!/min|hour/.test(tm))return;
  for(var i=0;i<r.m.length;i++){
    if(/\bbake\b/i.test(r.m[i])){ensureU(r);var add=" Oven: "+t+", "+tm.replace(/\s*\(.*\)/,"")+".";r.m[i]+=add;r.u.m[i]+=add;return;}
  }
});
/* 2. missing bake or finish steps */
addStep(2,"Bake on a lined tray at 180°C for 20 min until pale golden. Cool before moving.","Lined tray par 180°C par 20 min bake karein jab tak halke sunehri na ho jayein. Hilane se pehle thanda karein.");
addStep(3,"Bake at 170-180°C for 20-25 min until light golden.","170-180°C par 20-25 min bake karein jab tak halke sunehri na ho jayein.");
addStep(4,"Bake at 170°C (up/down) for 20-25 min until the edges are golden.","170°C (up/down) par 20-25 min bake karein jab tak kinaray sunehri na ho jayein.");
addStep(21,"Egg wash the pastry. Bake at 200°C for 20-30 min until puffed and golden.","Pastry par anday ki wash lagayein. 200°C par 20-30 min bake karein jab tak phool kar sunehri na ho jaye.");
addIng(21,[["Chicken tikka filling","as needed"],["Egg (for wash)","1"]]);
/* 3. safety: cook-through wording */
extend(44,3," Keep cooking until the chicken is tender, cooked through (74°C inside) and the oil separates."," Chicken naram aur poora pak jaye (andar 74°C) aur tel alag ho jaye tab tak pakayein.");
extend(39,2," Check that the chicken is 74°C inside."," Dekh lein ke chicken andar se 74°C ho.");
/* 4. ingredients used in the steps but missing from the list */
addIng(18,[["#","Topping (per pizza)"],["Cheese","200 g"],["Cooked chicken","200 g"]]);
addIng(20,[["#","Frying and glaze"],["Oil for frying","as needed"],["Chocolate (for dipping)","optional"]]);
addIng(31,[["Bread slices","as needed"],["Cooked chicken","as needed"]],"Eggs beaten, fried");
addIng(32,[["Chicken","500 g"],["Bread slices","8"],["Cheese","as needed"]]);
addIng(41,[["Chicken","500 g"],["Bread slices","8"]]);
addIng(33,[["Water","as needed (brine)"]],"Salt");
addIng(33,[["#","Frying"],["Oil for frying","as needed"]]);
addIng(36,[["#","Frying"],["Oil for frying","as needed"]]);
/* 5. numbers that look unusual: kept as in the notebook, listed for the teacher */
fix(12,"WAS: sugar 550 g next to 300 g flour (very sweet) → NOW: kept as in the notebook. CONFIRM with Sir Qadeer");
fix(13,"WAS: baking powder 7.5 g + soda 7.5 g for 250 g flour (high, can taste bitter) → NOW: kept as in the notebook. CONFIRM with Sir Qadeer");
fix(17,"WAS: gelatine 2 tbsp (about 20 g) for about 550 g mix (very firm) → NOW: kept as in the notebook, usual is about 2 tsp. CONFIRM with Sir Qadeer");
fix(35,"WAS: flour 3 tbsp + butter 2 tbsp for 700 ml milk (thin sauce) → NOW: kept as in the notebook, a medium sauce uses about 50 g each. CONFIRM with Mam Sadia");
fix(44,"WAS: total cooking about 15 min → NOW: cook until the chicken is 74°C inside and the oil separates. CONFIRM with Mam Sadia");
})();
