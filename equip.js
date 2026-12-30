/* Bartan aur machines ki SVG images (64x64) — Chef Guru game */
(function(){
"use strict";
var S=' stroke="#475569" stroke-width="1.6" stroke-linejoin="round"';
function p(d,f){return '<path d="'+d+'" fill="'+(f||"none")+'"'+S+'/>';}
function l(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||3)+'" stroke-linecap="round"/>';}
function r(x,y,w,h,f,q){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(q==null?3:q)+'" fill="'+f+'"'+S+'/>';}
function e(x,y,a,b,f){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+S+'/>';}
var ST="#cbd5e1",WD="#c98d4f",RD="#e11d48",DK="#334155",TL="#2f9fc4";
function bowlShape(f){return p("M7 30h50q-3 26-25 26T7 30Z",f)+e(32,30,25,6,"#dbeafe");}
function potShape(){return p("M14 26h36v24q0 7-7 7H21q-7 0-7-7Z",ST)+l("M14 32H5M50 32h9",DK,4);}
function flame(){return p("M22 62q-5-4 0-11q6 7 0 11M32 62q-6-5 0-13q7 8 0 13M42 62q-5-4 0-11q6 7 0 11","#38bdf8");}
var E={
bowl:["Bowl","Bowl",bowlShape(TL)],
spoon:["Chamcha","Spoon",l("M46 8L28 36",WD,6)+e(22,45,9,13,WD)],
spatula:["Spatula","Spatula",l("M44 6L32 30",WD,6)+p("M22 28l20 10-8 18q-2 4-6 2l-10-5q-4-2-2-6Z",RD)],
whisk:["Hath wali whisk","Hand whisk",l("M50 8L36 24",DK,7)+l("M36 24C10 24 6 50 14 56C22 62 40 46 36 24M36 24C22 30 10 46 14 56M36 24C34 40 24 54 14 56","#64748b",2.2)],
beater:["Electric beater","Electric beater",p("M10 20q4-12 24-12t22 14v10H10Z",RD)+l("M22 14h20",DK,5)+l("M22 32v12M42 32v12","#64748b",3)+e(22,51,7,10,"none")+e(42,51,7,10,"none")+l("M22 42v19M42 42v19","#64748b",1.6)],
masher:["Masher","Masher",l("M24 7h16",DK,7)+l("M32 10v30",ST,5)+l("M14 42h36M14 42v10h9V44h9v8h9V44h9v8",DK,3)],
thaal:["Thaal (bara bartan)","Kneading tray",e(32,40,29,15,ST)+e(32,37,23,10,"#e2e8f0")+e(32,35,13,8,"#f3d9a0")],
belan:["Belan","Rolling pin",r(14,25,36,14,WD,6)+r(3,29,11,6,"#8a5a2b")+r(50,29,11,6,"#8a5a2b")],
board:["Cutting board","Cutting board",r(6,14,46,36,WD,5)+r(52,27,9,10,WD,3)+'<circle cx="56.5" cy="32" r="2" fill="#fff"/>'],
knife:["Chhuri","Knife",p("M6 40Q24 14 44 16v14Q28 38 6 40Z","#e2e8f0")+r(43,16,17,11,"#3b2416",4)],
tray:["Baking tray","Baking tray",p("M10 22h44l8 24H2Z",ST)+p("M2 46h60v6H2Z","#94a3b8")+e(20,34,6,4,"#e3a857")+e(36,34,6,4,"#e3a857")+e(46,40,6,4,"#e3a857")+e(27,41,6,4,"#e3a857")],
oven:["Oven","Oven",r(5,7,54,50,"#e8edf2",5)+l("M12 14h1M20 14h1M52 14h1",RD,5)+r(28,11,18,7,"#10231a",2)+r(11,23,42,28,"#7c3a10",3)+l("M16 28h32",ST,3)+l("M17 45h30","#ffb02a",3)+l("M17 38h30",ST,1.5)],
gloves:["Oven gloves","Oven gloves",p("M20 58V42q-10-6-8-14q4-6 10 4V16q0-9 11-9t11 9v42Z",RD)+r(19,50,26,9,"#fde047")],
waterpan:["Paani wala pan","Water bath pan",r(4,28,56,24,ST,5)+r(8,32,48,8,"#69bdf0",2)+r(20,18,24,22,"#94a3b8",3)],
stove:["Chulha","Stove",r(6,30,52,16,DK,4)+e(32,30,18,5,"#0f172a")+l("M20 26v-6M28 26v-10M36 26v-10M44 26v-6","#38bdf8",4)+l("M16 39h1M48 39h1",ST,6)],
pan:["Frying pan","Frying pan",e(25,30,22,13,DK)+e(25,28,17,8,"#64748b")+l("M45 34l15 8",DK,7)+flame()],
pot:["Pateeli / saucepan","Saucepan",potShape()+e(32,26,18,5,"#94a3b8")+l("M24 18q-4-5 0-10M34 18q-4-5 0-10M44 18q-4-5 0-10","#94a3b8",2.5)],
karahi:["Karahi","Wok",p("M5 28h54q-6 24-27 24T5 28Z",DK)+e(32,28,27,7,"#64748b")+l("M5 28q-6-6 3-9M59 28q6-6-3-9",DK,4)],
fryer:["Karahi / deep fryer","Deep fryer",p("M7 26h50q-4 28-25 28T7 26Z",DK)+e(32,26,25,7,"#f59e0b")+e(25,26,5,3,"#fde68a")+e(39,27,5,3,"#fde68a")+l("M54 14L42 26",ST,3)],
grill:["Grill pan","Grill pan",e(27,34,24,18,DK)+l("M15 24v20M22 20v28M29 19v30M36 21v26","#94a3b8",2.5)+l("M49 38l12 7",DK,7)],
double:["Double boiler","Double boiler",r(17,36,30,21,ST,5)+p("M8 20h48q-4 20-24 20T8 20Z","#dbeafe")+r(24,21,16,9,"#6b3a22",2)],
blender:["Blender","Blender",p("M19 9h26l-4 33H23Z","#dbeafe")+r(18,4,28,7,DK)+p("M23 26h18l-2 16H25Z","#e8523f")+p("M20 42h24l5 18H15Z",RD)+'<circle cx="32" cy="51" r="4" fill="#fff"/>'],
fridge:["Fridge","Fridge",r(14,3,36,58,"#e8eef2",6)+l("M14 24h36","#64748b",2)+l("M20 12v7M20 31v14",DK,4)],
freezer:["Freezer","Freezer",r(14,3,36,58,"#cfe6ff",6)+l("M14 36h36","#64748b",2)+l("M32 8v22M23 13l18 12M41 13L23 25","#2563eb",2.5)+l("M20 43v10",DK,4)],
cover:["Geela kapra / dhakkan","Cloth or lid",bowlShape(TL)+p("M5 31Q10 12 32 14T59 31Q45 25 32 30T5 31Z","#fda4af")],
film:["Cling film / foil","Cling film / foil",r(6,30,44,18,"#f472b6",4)+e(50,39,6,9,"#fbcfe8")+p("M10 30L14 10h36l-3 20Z","#e2e8f0")],
rack:["Wire rack","Wire rack",p("M8 22h48l4 24H4Z")+l("M16 22l-3 24M24 22l-2 24M32 22v24M40 22l2 24M48 22l3 24M8 46v8M56 46v8","#64748b",2.5)],
clock:["Timer","Timer",e(32,35,24,24,"#fff")+l("M32 35V19M32 35l11 7",RD,3.5)+l("M26 5h12M32 5v6",DK,4)],
sieve:["Chhanni","Strainer",p("M8 26h36q-2 22-18 22T8 26Z",ST)+e(26,26,18,5,"#e2e8f0")+l("M44 28l17-4",DK,5)+l("M16 34h20M19 40h14M22 30v15M31 30v15","#64748b",1.2)],
cloth:["Malmal ka kapra","Muslin cloth",p("M32 14q-22 16-20 30t20 14q18 0 20-14T32 14Z","#f8fafc")+p("M26 16l-6-10 12 6 12-6-6 10Z","#e2e8f0")+l("M25 17h14",RD,3)],
cups:["Cupcake moulds","Cupcake moulds",p("M4 28h18l-3 24H7Z","#f472b6")+p("M23 28h18l-3 24H26Z","#38bdf8")+p("M42 28h18l-3 24H45Z","#facc15")+e(13,28,9,4,"#fde9b8")+e(32,28,9,4,"#fde9b8")+e(51,28,9,4,"#fde9b8")],
tin:["Cake tin / mould","Cake tin",p("M9 24v24q0 8 23 8t23-8V24Z",ST)+e(32,24,23,8,"#94a3b8")+l("M16 34v14M26 37v14","#f1f5f9",3)],
piping:["Piping bag","Piping bag",p("M10 8q22-8 44 0L37 48H27Z","#fff")+p("M27 48h10l-3 9-2-4-2 4Z",ST)+e(32,9,22,5,"#fda4af")+l("M32 57q-6 4 0 5q6-2 0-5","#f472b6",2)],
palette:["Palette knife","Palette knife",l("M50 12L40 24",DK,8)+p("M38 21l7 7-26 27q-7 6-11 2t2-11Z","#e2e8f0")],
plate:["Serving plate","Serving plate",e(32,38,29,17,"#fff")+e(32,36,19,10,"#fce7f3")],
cloche:["Serving dish","Serving dish",p("M8 46q0-30 24-30t24 30Z",ST)+e(32,13,4,4,"#d9a520")+r(3,46,58,7,"#94a3b8")],
plates:["3 plates (coating)","3 coating plates",e(17,23,15,9,"#fff8e7")+e(47,23,15,9,"#f6b73c")+e(32,45,15,9,"#c98b47")],
soap:["Sabun aur sink","Soap and sink",p("M6 36h52l-6 20H12Z","#dbeaf2")+l("M20 36V14q0-8 12-6v8","#94a3b8",5)+r(38,26,17,10,"#f9a8d4",4)+l("M32 20v12","#38bdf8",3)],
scale:["Kitchen scale","Kitchen scale",r(8,32,48,24,"#e8edf2",6)+r(21,39,22,10,"#10231a",2)+r(6,25,52,7,ST)+e(32,20,12,6,"#f3d9a0")],
measure:["Naap ke cups / chamche","Measuring cups",p("M10 18h28v30q0 8-14 8t-14-8Z","#dbeafe")+l("M38 24q14 2 9 16l-9 5",DK,3.5)+l("M12 28h10M12 36h14M12 44h10",RD,2)+l("M46 56l12-12",ST,4)+e(44,57,6,4,ST)]
,
glass:["Serving cups","Serving cups",p("M5 22h16l-3 30H8Z","#dbeafe")+p("M24 22h16l-3 30H27Z","#dbeafe")+p("M43 22h16l-3 30H46Z","#dbeafe")+l("M8 36h10M27 36h10M46 36h10","#f59e0b",8)],
jug:["Jug","Jug",p("M14 14h30l-3 42H17Z","#dbeafe")+l("M43 22q16 0 12 14l-13 8",DK,4)+p("M17 30h24l-2 24H19Z","#fbbf24")+l("M14 14l-7-4",DK,3)],
ladle:["Karchhi","Ladle",l("M48 6L26 40",DK,5)+p("M8 40h30q-2 18-15 18T8 40Z",ST)+e(23,40,15,4,"#d9a441")],
skewers:["Seekh","Skewers",l("M6 20L58 8M6 38L58 26M6 56L58 44","#94a3b8",3)+e(26,15,13,5,"#a8582f")+e(33,32,13,5,"#a8582f")+e(30,50,13,5,"#a8582f")],
brush:["Brush","Pastry brush",l("M54 8L34 30",WD,7)+p("M26 26l12 12-18 18q-8 2-10-4t2-10Z","#fde9b8")+l("M28 29l8 8",DK,4)],
hands:["Haath se","By hand",e(32,44,24,11,"#f3d9a0")+p("M10 16q4-6 10 0l10 14q2 8-8 8T8 28Z","#e8b08a")+p("M54 16q-4-6-10 0L34 30q-2 8 8 8t14-10Z","#e8b08a")],
mixer:["Dough machine","Dough mixer",p("M10 8h34q10 2 8 14H30v8h-9V20H10Z",RD)+r(8,54,46,7,DK)+r(12,20,9,34,RD)+p("M22 34h30q-2 18-15 18T22 34Z",ST)+l("M26 22v14","#64748b",3)]
};
/* ek kaam (station) ke liye kaunse bartan — recipe ke jumle ke mutabiq */
function gear(k,en,dish,all){
  var t=(en||"").toLowerCase(),tin=/cake|cheesecake|brownie|tart|swiss|loaf/.test(dish),
      mould=/mou?ld|\btins?\b|loaf|\bpan\b/.test(t),cups=/cup ?cake|muffin/.test(dish+" "+t);
  switch(k){
    case "gather":return ["scale","measure","bowl"];
    case "wash":return ["soap"];
    case "whisk":return ["bowl",handWhisk(t)?"whisk":"beater"];
    case "mix":return ["bowl",/spatula/.test(t)?"spatula":/\bhand\b/.test(t)&&!/whisk/.test(t)?"hands":"spoon"];
    case "fold":return ["bowl",/\bhand\b/.test(t)?"hands":"spatula"];
    case "mash":return ["bowl","masher"];
    case "knead":return /machine|mixer/.test(t)?["mixer"]:["thaal","hands"];
    case "roll":return /dough|pastry|thin|rectangle|rolling pin|margarine|butter/.test(t)?["board","belan"]:["board","hands"];
    case "shape":return /skewer/.test(t)?["skewers","hands"]:/patt|ball|nugget|burger|kabab/.test(t)?["scale","hands"]:/tart/.test(t)?["tin","hands"]:["tray","hands"];
    case "cut":return ["board","knife"];
    case "fridge":return ["fridge"];
    case "freezer":return ["freezer"];
    case "proof":return ["bowl","cover"];
    case "wait":return ["clock"];
    case "wrap":return ["film"];
    case "oven":return ["oven",cups?"cups":mould||(tin&&!/tray|biscuit|cookie/.test(t))?"tin":"tray","gloves"];
    case "steam_oven":return ["oven","waterpan","tin","gloves"];
    case "preheat":return ["oven"];
    case "cool":return /after bak|on the tray|skewer|cool\.? then frost|frost with|\bbake/.test(t)?["rack"]:["bowl","clock"];
    case "stove":return ["stove",vessel(t+(dish==="soup"?" soup":""))];
    case "fryer":return ["stove","fryer"];
    case "grill":return ["stove","grill"];
    case "double":return ["stove","double"];
    case "blend":return ["blender"];
    case "squeeze":return ["cloth","bowl"];
    case "soak":return /sponge|pastry|cake|layer/.test(t)?["jug",mould?"tin":"plate"]:["bowl"];
    case "strain":return /cloth|kapr/.test(t)?["cloth","bowl"]:["sieve","bowl"];
    case "coat":return ["plates"];
    case "pour":
      if(cups)return ["cups"];
      if(/into (the )?(cups|glasses)|spoon into cups/.test(t))return ["jug","glass"];
      if(/egg.*stream|slurry|stock|soup/.test(t))return ["ladle","pot"];
      if(/fries|plate|over (chicken|them|the buns)/.test(t))return ["ladle","plate"];
      if(mould||(tin&&!/syrup|sauce|cream/.test(t))||/bak|freez/.test(t))return ["jug","tin"];
      return ["jug",/syrup|sauce/.test(t)?"plate":"bowl"];
    case "pipe":return ["piping",/tray|cookie|biscuit/.test(t)?"tray":"plate"];
    case "deco":
      if(/brush|egg wash/.test(t))return ["brush","tray"];
      if(/bread|bun|tortilla|sandwich|roll|shawarma|sheet|patt|pastry squares/.test(t))return ["board","spoon"];
      if(/frost|cream|ganache|design|glaze/.test(t))return ["plate","palette"];
      return ["plate","spoon"];
    case "serve":return /soup/.test(t+" "+dish)?["bowl","ladle"]:["plate","cloche"];
    default:return [];
  }
}
function handWhisk(t){return /whisk/.test(t)&&!/beat|electric|whip|cream/.test(t);}
function vessel(t){return /karahi|wok/.test(t)?"karahi":/boil|simmer|soup|stock|saucepan|pateel|milk|\bdum\b|rice|macaroni|spaghetti|noodle|heat cream|water/.test(t)&&!/saut|\bfry|sear|toast/.test(t)?"pot":"pan";}
window.RL_EQUIP={E:E,gear:gear,handWhisk:handWhisk,vessel:vessel,
  svg:function(k,size){return '<svg viewBox="0 0 64 64" width="'+size+'" height="'+size+'" role="img" aria-label="'+E[k][1]+'">'+E[k][2]+'</svg>';}};
})();
