/* v66: food-safety temperatures (USDA FSIS), teacher-check notes, and full steps for Sandwich (B). */
(function(){
function note(names,ground){
  var t=names.join("|").toLowerCase().replace(/chicken (powder|stock|tikka masala)|beef stock|salt \(chicken\)|oil \(chicken\)/g,""),a=[];
  if(/chicken/.test(t))a.push("Food safety: chicken andar se kam az kam 74°C / 165°F tak pakayein (thermometer se check karein).");
  if(/beef mince|beef keema/.test(t)||(ground&&/beef/.test(t)))a.push("Food safety: beef mince andar se kam az kam 71°C / 160°F tak pakayein.");
  else if(/beef/.test(t))a.push("Food safety: beef ke poore tukre / strips kam az kam 63°C / 145°F, phir 3 min rest. Keema ho to 71°C / 160°F.");
  return a;
}
var CHECK={"Shortcrust Pastry":"Teacher se confirm karein: sugar list mein hai, lekin tareeqe mein kab daalni hai yeh nahi likha.",
"Oatmeal Bread":"Teacher se confirm karein: baking powder list mein hai, lekin tareeqe mein kab daalna hai yeh nahi likha."};
var chef=window.CHEF_DATA||[],B="Chicken Grilled Sandwich (B)",full=chef.filter(function(r){return r.n===B;})[0];
(window.RECIPES||[]).forEach(function(r){
  if(r.__safe||!r.i)return;r.__safe=1;
  var add=note(r.i.map(function(x){return x[0];}),/smash/i.test(r.n));if(CHECK[r.n])add.push(CHECK[r.n]);
  if(add.length)r.fix=(r.fix||[]).concat(add);
  if(r.n===B&&full&&r.m.length<full.s.length){r.m=full.s.map(function(s){return s[1];});if(r.u&&r.u.m)r.u.m=full.s.map(function(s){return s[0];});}
});
chef.forEach(function(r){
  if(r.__safe)return;r.__safe=1;
  var add=note((r.q||[]).map(function(x){return x.split(":")[0];}),/smash/i.test(r.n));if(CHECK[r.n])add.push(CHECK[r.n]);
  if(add.length)r.tip=[r.tip].concat(add).filter(Boolean).join(" ");
});
})();
