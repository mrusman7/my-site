/* v71: recipe notes follow the chosen language (English / Roman Urdu). */
(function(){
var P="Corrected (standard baking reference): ";
var GEL="Do not boil gelatine: bloom it in cold water for 5 minutes, then warm gently to dissolve (boiling weakens its set).";
var LV="The notebook had 15 g soda + 15 g baking powder (far too much, bitter taste): now 4 g soda and 8 g baking powder. ";
var EN={
"Cookies":"The notebook had no step for the eggs and vanilla: they now go in after the butter and sugar. Beat 3-5 min instead of 15-20; bake 15-18 min instead of 20.",
"Coconut Biscuits":"The 40 g flour had no step: it goes in with the coconut.",
"Simple Biscuits":"The notebook had no step for the egg: it now goes in after the butter and sugar. The method mentioned baking soda, which is not in the list and is not needed here.",
"Red Velvet Cake":"The notebook said 200°C for 45 min (the cake burns or dries): 175°C for 30-35 min.",
"Molten Lava Cake":"The notebook said 300°C (far too hot for a home oven): 220°C for 10-12 min, until the edges are set and the centre is soft.",
"Lemon Tarts":"The notebook had no oven temperature: 180°C. Start checking at 15 minutes.",
"Brownies":LV+"Oven 175°C for 35-40 min instead of 200°C for 45.",
"Chocolate Fudge Cake":LV+"Oven 175°C instead of 200°C.",
"Coffee Cake":LV+"Oven 175°C instead of 200°C.",
"Cupcake":"The notebook had 5 tsp baking powder and 3 tsp soda (far too much, soapy taste). For 500 g flour: 4 tsp baking powder, no soda. Oil goes in after the eggs. 180°C for 18-22 min instead of 190°C for 25.",
"Tea Cake":"1 tsp soda was too much for 200 g flour: 1/4 tsp soda and 2 tsp baking powder. Oven 175°C instead of 200°C.",
"Frozen Cheese Cake":"Mixing melted butter into the biscuit base was not written. "+GEL,
"Puff Pastry / Chicken Patties":"The notebook had no oven temperature or time: 200°C for 20-25 min in a preheated oven. Rest the dough in the fridge, not at room temperature, so the layers form. The patty filling must be cooked and cooled first.",
"Cream Cheese":"The notebook said boil for an hour at '80°F' and hang for 24 hours. Correct: heat to 85°C, add vinegar off the heat, salt after straining, and strain in the fridge.",
"Shortcrust Pastry":"The sugar had no step: for sweet tarts add it with the flour and salt.",
"Mushroom Sauce":"The salt had no step.",
"Rafaello Cake":"The time line was empty: with a ready sponge this is assembly only.",
"Black Forest Cake":"The notebook said 200°C for 40-45 min: 175°C for 30-35 min.",
"Mousse Cake":GEL+" Heat the egg yolk mixture to 71°C.",
"Cake Rusk":"25 g baking powder + 10 g soda was far too much: 20 g and 3 g. First bake at 175°C, cool and slice, then dry at 150°C.",
"Three Milk Cake":"The notebook listed no flour: an estimate of 300 g flour + 3 tsp baking powder (make a small test batch first and confirm with your teacher). Oven 175°C.",
"White Angel Cake":"Mixing melted butter into the biscuit base was not written. "+GEL+" Heat the egg yolk mixture to 71°C.",
"Cinnamon Roll":"The notebook had no temperature or time: 180°C for 20-25 min; the centre roll should reach about 88°C.",
"Simple / Garlic Bread":"250°C is too hot for bread: use 200-220°C.",
"Kunafa":"The notebook had no baking step, temperature or time: mix melted butter into the dough, bake at 200°C for 30-35 min, then pour cooled syrup over the hot kunafa.",
"Oatmeal Bread":"The baking powder had no step: it now goes in with the dry ingredients.",
"Churros":"The notebook had no piping or frying steps. 1 kg water for 480 g flour makes a very thin batter: 700 g (test first).",
"American / New York Cheese Cake":"The notebook said 250°C for 45 min (the cheesecake cracks): 160°C water bath for 60-70 min, then chill overnight.",
"Plum Cake":"The oil had no step: it goes in with the eggs. Oven 180°C instead of 200°C.",
"Bread Pudding":"The notebook had no temperature or time: 175°C water bath for 45-60 min until the custard is set (71°C). Raisins go in with the bread.",
"Waffles":"The method mentioned baking soda, which is not in the list (not needed). Oil goes in with the milk.",
"Banana Bread":"The notebook said 200°C (burnt outside, raw inside): 175°C for 50-60 min."};
/* notes that were never "corrections": matched by their opening words */
var MORE=[
["Almonds KI recipe","The notebook's list had no almonds; they are added here 'for topping'."],
["KI recipe mein crunch","The notebook says 'pour melted butter' for the crunch, but the crunch list has only sugar; melted sugar is assumed. It does not say when to add the 200 g whipping cream."],
["KI recipe mein garmiyon","The notebook gives no yeast amount for summer and no frying temperature."],
["KI recipe mein bake time","The notebook gives no bake time."],
["KI recipe mein 'Coffee","The notebook says 'Coffee powder 10g Syrup' but gives no method for the syrup."],
["Whipping cream (200 g)","The notebook does not say when to add the 200 g whipping cream."],
["KI recipe mein miqdaar","The notebook gives no quantities."],
["Alaska sponge ki recipe aur","The notebook has no recipe for the Alaska sponge and no cream or milk amounts."],
["Alaska sponge ki recipe KI","The notebook has no recipe for the Alaska sponge."],
["Food safety: chicken","Food safety: cook chicken to at least 74°C / 165°F inside (check with a thermometer)."],
["Food safety: beef mince","Food safety: cook minced beef to at least 71°C / 160°F inside."],
["Food safety: beef ke","Food safety: cook whole cuts and strips of beef to at least 63°C / 145°F, then rest 3 minutes. Minced beef: 71°C / 160°F."]];
function en(n,f){
  if(/^Theek kiya gaya/.test(f))return EN[n]?P+EN[n]:f;
  for(var i=0;i<MORE.length;i++)if(f.indexOf(MORE[i][0])===0)return MORE[i][1];
  return f;
}
window.RL_noteEN=en;
(window.RECIPES||[]).forEach(function(r){
  if(!r.fix||!r.fix.length)return;var ur=r.fix;
  Object.defineProperty(r,"fix",{configurable:true,enumerable:true,
    get:function(){return window.RL&&RL.ST&&RL.ST.lang==="en"?ur.map(function(f){return en(r.n,f);}):ur;},
    set:function(v){ur=v;}});
});
/* Chef Guru tips: split the joined tip back into notes and translate each */
(window.CHEF_DATA||[]).forEach(function(r){
  if(!r.tip)return;var ur=r.tip;
  Object.defineProperty(r,"tip",{configurable:true,enumerable:true,
    get:function(){var l=document.getElementById("lang");if(!l||l.textContent!=="EN")return ur;
      return ur.split(/(?=Theek kiya gaya|Food safety:)/).map(function(x){return en(r.n,x.trim());}).join(" ");},
    set:function(v){ur=v;}});
});
})();
