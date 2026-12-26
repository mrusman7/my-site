// RECIPE ADD: neeche NEW_RECIPES mein block copy karein. id har recipe ka alag ho (201, 202...).
// group: bis=biscuits cak=cakes bre=breads sau=sauces sta=starters mai=mains gri=grill
const NEW_RECIPES = [
/* Is misaal ke aage peeche se comment ke nishan hata kar istemal karein
  { id:201, name:"Meri Recipe", emoji:"🍮", group:"cak", level:2, minutes:40, makes:"4 servings",
    ingredients:[["Milk","500 ml"],["Sugar","100 g"]],
    steps:["Doodh garam karein.","Cheeni daal kar pakayein."] },
*/
];
// RECIPE REMOVE: number yahan likhein, misaal [12, 45]
const HIDE_RECIPES = [];

(function(){
  const R = window.RECIPES;
  NEW_RECIPES.forEach(n => {
    // adhoori recipe poori website band na kare: usay chhor dein
    if (!n || typeof n.id !== "number" || !n.name || !Array.isArray(n.ingredients) || !Array.isArray(n.steps) || !n.steps.length) { console.warn("Recipe skipped (id, name, ingredients, steps zaroori hain):", n); return; }
    if (R.some(r => r.id === n.id)) return;
    R.push({ id:n.id, n:n.name, e:n.emoji||"🍽️", g:(window.GM && window.GM[n.group]) ? n.group : "mai", lv:n.level||1, ti:n.minutes||30, y:n.makes||"",
      i:n.ingredients, m:n.steps, o:n.temperature||"", src:"mine", u:{ m:n.steps.slice() } });
  });
  for (let i=R.length-1;i>=0;i--) if (HIDE_RECIPES.includes(R[i].id)) R.splice(i,1);
})();
