/* Groups, levels, time and yield for the 44 notebook recipes; merges Urdu overlay. Runs after data.js, ur1.js, data2.js. */
(function(){
window.GM={
 bis:{en:"Biscuits",ur:"Biscuits",c:"#d97706",e:"🍪"},
 cak:{en:"Cakes & Desserts",ur:"Cakes aur Mithai",c:"#db2777",e:"🍰"},
 bre:{en:"Breads & Pastry",ur:"Breads aur Pastry",c:"#7c3aed",e:"🥐"},
 sau:{en:"Sauces & Basics",ur:"Sauces aur Basics",c:"#dc2626",e:"🥫"},
 sta:{en:"Soups, Salads & Starters",ur:"Soup, Salad aur Starters",c:"#0d9488",e:"🥗"},
 mai:{en:"Mains",ur:"Main Khana",c:"#ea580c",e:"🍝"},
 gri:{en:"Grill & Fast Food",ur:"Grill aur Fast Food",c:"#92400e",e:"🍔"}
};
window.GORDER=["bis","cak","bre","sau","sta","mai","gri"];
var MG={1:"bis",2:"bis",3:"bis",4:"bis",5:"bis",6:"cak",7:"cak",8:"cak",9:"cak",10:"cak",11:"cak",12:"cak",13:"cak",14:"cak",15:"cak",16:"cak",17:"cak",18:"bre",19:"sau",20:"bre",21:"bre",22:"sau",23:"sau",24:"sau",25:"sta",26:"sta",27:"sta",28:"sta",29:"gri",30:"sau",31:"gri",32:"gri",33:"gri",34:"mai",35:"mai",36:"gri",37:"gri",38:"gri",39:"mai",40:"mai",41:"gri",42:"mai",43:"gri",44:"mai"};
var MM={
1:[2,40,"about 30 cookies (40 g each)"],2:[1,40,"about 40 pieces (20 g each)"],3:[1,40,"about 45 pieces (20 g each)"],4:[2,40,"about 30 biscuits"],5:[2,40,"about 30 biscuits"],
6:[3,60,"1 cake (8-inch)"],7:[3,75,"1 cake (8-inch, 2 layers)"],8:[5,25,"6 small cakes"],9:[3,45,"1 roll"],10:[3,90,"about 10 layers"],11:[4,90,"about 30 tarts"],12:[2,70,"1 large tray"],13:[2,70,"1 cake (9-inch)"],14:[2,30,"about 12 bars"],15:[2,40,"about 24 cupcakes"],16:[1,40,"1 small cake or 8 muffins"],17:[4,390,"1 cheesecake (8-inch), freeze 5-6 h"],
18:[3,120,"4 pizzas (400 g dough each)"],19:[4,30,"about 900 g paste"],20:[4,150,"about 30 donuts"],21:[5,240,"about 25 pieces"],22:[2,240,"about 500 g cheese"],23:[1,70,"topping for 2-3 pizzas"],24:[1,25,"about 2 cups (4 pizzas)"],
25:[1,10,"4 servings"],26:[1,25,"4 servings"],27:[2,40,"about 10 servings"],28:[1,25,"about 8 servings"],
29:[2,40,"4 wraps"],30:[1,40,"for 500 g chicken"],31:[1,25,"2-3 sandwiches"],32:[2,60,"4 sandwiches"],33:[3,150,"about 30 wings"],34:[3,75,"4 servings"],35:[4,90,"1 tray (6 servings)"],36:[4,90,"about 10 patties (70 g each), plus overnight freeze"],37:[2,20,"6 patties (65 g each)"],38:[2,40,"4 rolls"],39:[3,330,"8 legs"],40:[4,60,"4 pieces"],41:[2,60,"4 sandwiches"],42:[2,50,"2 steaks"],43:[3,60,"about 25 kababs"],44:[3,45,"5-6 servings"]
};
var UR=window.UR1||{};
window.RECIPES.forEach(function(r){
  if(r.id<=44){
    var m=MM[r.id],u=UR[r.id];
    r.src="mine";r.g=MG[r.id];r.lv=m[0];r.ti=m[1];r.y=m[2];
    r.u={m:u.m,t:u.t};
  }
});
/* food-safety fix: do not wash raw chicken */
var kar=window.RECIPES.filter(function(r){return r.id===44;})[0];
if(kar){kar.m[0]="Pat chicken dry with tissue, fry in oil 3-4 min.";}
window.RECIPES.sort(function(a,b){return a.id-b.id;});
})();
