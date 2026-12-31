/* Realistic SVG ingredient art (64x64). Website aur 3D kitchen dono use karte hain. */
(function(){
var d=document.createElement("div");d.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
d.innerHTML='<svg width="0" height="0"><defs><radialGradient id="rlsh" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".65"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient><linearGradient id="rlcy" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".3" stop-color="#fff" stop-opacity=".55"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs></svg>';
(document.body||document.documentElement).appendChild(d);
function P(p,f,s){return '<path d="'+p+'" fill="'+f+'"'+(s?' stroke="'+s+'" stroke-width="1.5"':"")+'/>';}
function O(x,y,rx,ry,f){var a='<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="';return a+f+'"/>'+a+'url(#rlsh)"/>';}
function L(p,c,w){return '<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="'+(w||2)+'" stroke-linecap="round"/>';}
function R(x,y,w,h,f,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||2)+'" fill="'+f+'"/>';}
var leaf=function(x,y,a,c){return '<g transform="translate('+x+' '+y+') rotate('+a+')">'+P("M0 0C-9-6-9-18 0-22C9-18 9-6 0 0Z",c)+L("M0-2V-18","#ffffff66",1)+'</g>';};
function heap(c){var s=O(32,44,24,7,"#cbd5e1")+P("M9 44Q20 16 32 18T55 44Q32 52 9 44Z",c,"#00000022");for(var i=0;i<14;i++)s+='<circle cx="'+(18+i*29%29)+'" cy="'+(30+i*11%14)+'" r="1" fill="#00000022"/>';return s+P("M6 43Q32 54 58 43Q54 60 32 60T6 43Z","#e8d3b0","#a1824f");}
function jug(c){return L("M45 24q14 2 9 16q-3 8-11 9","#bfdbfe",4)+P("M16 10L12 14l5 5v33q0 7 15 7t15-7V12Z","#eef6ff","#7aa7c7")+P("M19 24h26v28q0 5-13 5t-13-5Z",c)+P("M17 12h30v40q0 7-15 7t-15-7Z","url(#rlcy)");}
function bottle(c,cap){return R(26,4,12,8,cap||"#b91c1c")+P("M27 12h10v9q10 5 10 14v21q0 4-4 4H21q-4 0-4-4V35q0-9 10-14Z",c,"#00000055")+R(19,36,26,14,"#fffdf5")+R(24,41,16,3,c)+P("M27 12h10v9q10 5 10 14v21q0 4-4 4H21q-4 0-4-4V35q0-9 10-14Z","url(#rlcy)");}
function jar(c){return R(17,8,30,9,"#a16207")+P("M15 18h34v36q0 6-6 6H21q-6 0-6-6Z","#f1f5f9","#94a3b8")+R(18,25,28,32,c,5)+R(20,34,24,12,"#fffdf5")+R(15,18,34,42,"url(#rlcy)",6);}
var A={
ring:function(){var s="";[[24,26],[40,42]].forEach(function(q){s+=O(q[0],q[1],18,15,"#f8c21c")+O(q[0],q[1],6,5,"#fff7d6");});return s;},
cocktail:function(){var s=P("M6 34h52q-3 24-26 24T6 34Z","#e2e8f0","#94a3b8");["#f8c21c","#dc2626","#84cc16","#fb923c","#f8c21c","#dc2626","#fff1c4"].forEach(function(c,i){s+=R(12+i*6,26+(i%3)*5,10,10,c,3);});return s;},
egg:function(){return O(24,36,15,21,"#e9b98a")+O(43,42,13,17,"#fbf1e1");},
yolk:function(){return O(32,38,27,19,"#fffdf8")+O(33,36,11,10,"#f59e0b");},
milk:function(){return jug("#ffffff");},water:function(){return jug("#cfeefd");},juice:function(c){return jug(c||"#fbbf24");},
cream:function(){return P("M10 34h44q-2 24-22 24T10 34Z","#e2e8f0","#94a3b8")+P("M13 34q0-10 10-10q0-12 12-14q-3 7 4 9q10 2 9 8q5 2 4 7Z","#fffdf3","#e7dcc0");},
butter:function(c){c=c||"#fde68a";return P("M6 34L20 22h38L44 34Z","#fff3b8")+P("M6 34h38v18H6Z",c)+P("M44 34l14-12v18L44 52Z","#eab308")+P("M4 50h40l18-14v5L46 58H4Z","#e5e7eb");},
cheese:function(){return P("M5 34L44 14q14 6 15 20Z","#fde047","#ca8a04")+P("M5 34h54v20H5Z","#facc15","#ca8a04")+O(18,45,4,4,"#eab308")+O(40,42,6,5,"#eab308")+O(34,26,4,2,"#eab308");},
choc:function(){var s=R(10,8,44,48,"#5b2f17",3),i,j;for(i=0;i<3;i++)for(j=0;j<3;j++)s+=R(13+i*13.5,11+j*15,12,13,"#7a4526")+R(14+i*13.5,12+j*15,10,3,"#a26a44");return s;},
tomato:function(){return O(32,37,23,21,"#e11d1d")+P("M32 17l4 7 9-2-7 6 5 6-11-3-11 3 5-6-7-6 9 2Z","#2f7d20")+L("M32 18q0-7 5-10","#2f7d20",3);},
onion:function(){return P("M32 8q3 10 14 15q12 8 10 20q-4 15-24 15T8 43q-2-12 10-20q11-5 14-15Z","#a83a77")+P("M32 8q3 10 14 15q12 8 10 20q-4 15-24 15T8 43q-2-12 10-20q11-5 14-15Z","url(#rlsh)")+L("M32 12q-18 22-6 44M32 12q18 22 6 44","#f3c4dd",1.2)+L("M28 57l-3 5M34 58l2 5","#c8a27a",1);},
garlic:function(){return P("M32 8q2 12 16 20q12 12 0 24q-16 10-32 0q-12-12 0-24Q30 20 32 8Z","#f7f0e4","#bfa98a")+L("M32 14q-12 18-6 42M32 14q12 18 6 42","#cdb89a",1.2);},
potato:function(){return O(32,37,26,19,"#c99655")+L("M20 30h3M38 42h3M42 27h2M24 45h2","#7c5327",2.5);},
carrot:function(){return P("M45 17q9 7 1 15L8 58Q5 56 7 53L32 19q6-8 13-2Z","#f97316","#c2540a")+L("M27 30l7 5M18 42l6 4M37 24l6 5","#c2540a",1.5)+leaf(45,19,10,"#2f9e44")+leaf(46,20,55,"#43b35a");},
capsicum:function(c){c=c||"#1f9d3a";return P("M32 18q14-9 23 4q6 14-5 29q-8 11-18 4q-10 7-18-4Q3 36 9 22q9-13 23-4Z",c)+P("M32 18q14-9 23 4q6 14-5 29q-8 11-18 4q-10 7-18-4Q3 36 9 22q9-13 23-4Z","url(#rlsh)")+L("M32 18q-2-8 5-12","#3f6b1c",4);},
chilli:function(c){return P("M46 15q6 6 2 15Q38 52 8 58q14-12 20-25q7-22 18-18Z",c||"#dc2626")+P("M46 15q6 6 2 15Q38 52 8 58q14-12 20-25q7-22 18-18Z","url(#rlsh)")+L("M45 16q2-8 10-9","#2f7d20",4);},
cucumber:function(){return '<g transform="rotate(-28 32 32)">'+O(32,32,29,11,"#2f8f2f")+L("M10 30h40M14 36h34","#8fd17a",1)+'</g>'+O(47,48,11,11,"#2f8f2f")+O(47,48,8.5,8.5,"#d9f2b8")+L("M44 46h1M50 46h1M47 52h1","#7ca35a",2);},
cabbage:function(){return O(32,35,26,24,"#9ed36a")+L("M32 58q-4-24-20-32M32 58q2-30 22-36M32 58q-2-18 4-44M14 42q10 0 17 10M52 38q-12 2-18 14","#eaf8d5",2);},
lettuce:function(){return P("M32 60Q8 54 6 36q8 0 6-8q-2-12 12-12q4-12 14-5q14-4 12 11q12 2 6 14q8 4-4 10q-4 12-20 14Z","#7cc242","#4d8a22")+L("M32 58V20M32 44L18 30M32 38l13-13","#e3f6c4",2);},
herb:function(){return L("M32 60V24","#3f7d20",3)+leaf(32,28,0,"#2f9e44")+leaf(31,42,-55,"#43b35a")+leaf(33,42,55,"#43b35a")+leaf(31,54,-70,"#2f9e44")+leaf(33,54,70,"#2f9e44");},
lemon:function(){return O(30,34,25,19,"#fde047")+O(5,34,4,3,"#eab308")+O(55,34,4,3,"#eab308")+leaf(44,18,50,"#2f9e44");},
apple:function(){return P("M32 20q14-9 23 5q6 16-7 29q-8 8-16 3q-8 5-16-3Q3 41 9 25q9-14 23-5Z","#d61f26")+P("M32 20q14-9 23 5q6 16-7 29q-8 8-16 3q-8 5-16-3Q3 41 9 25q9-14 23-5Z","url(#rlsh)")+L("M32 20q0-9 5-13","#6b3f1d",3)+leaf(36,14,70,"#2f9e44");},
banana:function(){return P("M10 12q2 30 46 34q-8 16-28 10Q4 46 5 14Z","#fcd93a","#b8860b")+R(5,7,6,8,"#6b4a12");},
mushroom:function(){return P("M25 36h14l3 20q-10 6-20 0Z","#f4ead8","#b9a583")+P("M6 36Q8 10 32 9t26 27q-26 8-52 0Z","#b98a5e")+P("M6 36Q8 10 32 9t26 27q-26 8-52 0Z","url(#rlsh)");},
broccoli:function(){return P("M27 34h10l4 24H23Z","#a7d36b")+O(20,30,13,12,"#2f8f3a")+O(44,30,13,12,"#2f8f3a")+O(32,19,15,14,"#37a344");},
chicken:function(){return P("M38 8q18 2 18 20q-2 18-24 18q-6 0-9 5l-8-8q5-3 5-9Q20 8 38 8Z","#e9a178","#b56a43")+P("M38 8q18 2 18 20q-2 18-24 18L20 34Q20 8 38 8Z","url(#rlsh)")+L("M19 47L11 55","#f8eedc",7)+O(8,54,4.5,4.5,"#f8eedc")+O(12,59,4.5,4,"#f8eedc");},
meat:function(){return P("M7 34Q8 12 34 13t24 20q0 19-26 20Q8 55 7 34Z","#b4232a","#7f1d1d")+L("M16 34q10-10 20-2t14-4M20 44q10-4 18 0","#f6d5d0",3);},
mince:function(){var s=heap("#c2545a");for(var i=0;i<16;i++)s+=O(17+i*13%31,28+i*7%17,3,2.4,i%3?"#d97780":"#f1c4c4");return s;},
powder:function(c){return heap(c||"#fbf6ea");},
grain:function(c){var s=heap(c||"#f7f3e3");for(var i=0;i<22;i++)s+=O(17+i*17%31,27+i*7%17,3,1.3,"#fffdf4");return s;},
nuts:function(c){var s="",i;for(i=0;i<7;i++)s+=O(16+(i%3)*16+(i>5?8:0),22+Math.floor(i/3)*15,8,6,c||"#b87f4a")+L("M"+(12+(i%3)*16)+" "+(22+Math.floor(i/3)*15)+"h9","#7c4f26",1);return s;},
bread:function(){return P("M10 30q-6-16 12-17h22q18 1 11 17v24q0 4-4 4H14q-4 0-4-4Z","#e2a857","#9a6420")+P("M15 31q-4-11 9-12h17q13 1 8 12v21H15Z","#fbe8bd");},
flat:function(){return O(32,36,29,19,"#e9c58a")+O(22,30,5,3,"#c48b45")+O(42,40,6,4,"#c48b45")+O(36,27,3,2,"#c48b45");},
pasta:function(){var s="",i;for(i=0;i<8;i++)s+=L("M6 "+(14+i*5.5)+"q13-9 26 0t26 0","#f2c14e",3);return s;},
biscuit:function(c){return O(32,34,26,24,c||"#d99a4e")+L("M22 26h1M32 22h1M43 27h1M20 38h1M32 34h1M44 40h1M27 47h1M38 47h1","#8a5a22",3.5);},
oil:function(c){return bottle(c||"#f4b400","#eab308");},sauce:function(c){return bottle(c||"#c81e1e");},
jar:function(c){return jar(c||"#e8c27a");},tin:function(c){c=c||"#2563eb";return R(16,10,32,48,c,4)+R(14,8,36,7,"#cbd5e1")+R(19,24,26,18,"#fffdf5")+R(23,31,18,4,c)+R(16,14,32,44,"url(#rlcy)",4);}};
A.paper=function(){return P("M10 14l38-6l8 40l-38 8Z","#f3e3c3","#b59a6a")+L("M18 24l28-5M21 34l28-5M24 44l28-5","#d6bd8d",1.5);};
A.chips=function(){return many(7,function(i){var x=12+(i%3)*18+(i>5?18:0),y=14+Math.floor(i/3)*17;return P("M"+(x+2)+" "+y+"q11 11 8 16q-8 6-16 0q-3-5 8-16Z","#5b3218","#3b1d0f");});};
A.sprinkles=function(){var c=["#e11d48","#2563eb","#f59e0b","#16a34a","#9333ea"];return many(18,function(i){var x=12+i*17%40,y=14+i*23%36;return L("M"+x+" "+y+"l"+(i%2?7:-6)+" "+(i%3?4:7),c[i%5],3.5);});};
A.shreds=function(c){var s=heap(c||"#fde68a");for(var i=0;i<16;i++)s+=L("M"+(16+i*13%30)+" "+(25+i*7%18)+"l"+(i%2?7:-6)+" "+(i%3+2),"#fff7c2",2.5);return s;};
A.slices=function(){var s="";[0,7,14].forEach(function(d){s+=P("M"+(8+d)+" "+(22+d)+"h34v22h-34Z","#fbbf24","#c2860b");});return s+O(30,48,3,2,"#e59e0b");};
A.wedge=function(){return P("M6 40L46 16q12 8 12 22L20 56Z","#f7e2a0","#b9892a")+P("M6 40v10l14 12v-6Z","#d9b45a")+P("M20 56l38-18v9L20 62Z","#e8c56a")+L("M22 38l6-3M36 32l5 2M30 46l7-2","#c9a14f",2.5);};
A.ball=function(){return O(32,54,27,7,"#94a3b8")+O(32,38,24,21,"#d6c690")+O(32,37,22,19,"#fff6d8")+O(24,30,7,5,"#ffffff")+L("M16 50q16 9 32 0","#e7ddc0",2);};
A.wing=function(){return P("M8 40q4-18 22-14q8-14 24-8q8 8-4 14q-6 2-10 8q-10 16-32 0Z","#eba17a","#a85f3c")+O(20,40,5,3,"#f6c3a0");};
A.drum=function(){return P("M34 8q22 0 20 22q-6 18-24 14l-10 8q-10-4-6-10l10-8q-4-24 10-26Z","#e9966c","#a85f3c")+L("M20 46L10 54","#f3ead8",7)+O(8,52,4,4,"#f3ead8")+O(13,58,4,4,"#f3ead8");};
A.fillet=function(){return P("M6 36q8-22 32-18t20 18q-6 18-28 18T6 36Z","#f3bda2","#b86b52")+L("M16 34q18-8 34 4M20 44q14-4 24 2","#fde3d5",2);};
A.cooked=function(){var s=O(32,48,26,9,"#cbd5e1");[[20,38],[34,30],[46,40],[30,44],[40,46],[24,48]].forEach(function(q){s+=R(q[0]-7,q[1]-6,14,11,"#d9902f",4)+R(q[0]-4,q[1]-4,6,3,"#f4c06a");});return s;};
A.seeds=function(c,k){var s=O(32,46,26,9,"#cbd5e1"),i;for(i=0;i<20;i++){var x=14+i*17%37,y=24+i*11%24;s+=k==="p"?O(x,y,5,3,c)+L("M"+(x-3)+" "+y+"h6","#d9f99d",1):k==="s"?P("M"+x+" "+(y-5)+"q6 6 0 10q-6-4 0-10Z",c,"#4b5563"):O(x,y,3,2,c);}return s;};
A.noodle=function(){var s="",i;for(i=0;i<7;i++)s+=L("M"+(8+i*3)+" "+(18+i*6)+"q8 10 16 0t16 2t10-4","#f6d77a",3);return s;};
A.straight=function(){var s="",i;for(i=0;i<9;i++)s+=L("M"+(14+i*3.6)+" 6L"+(18+i*3.6)+" 58","#f2c14e",2);return s+R(16,28,36,9,"#c81e1e");};
A.nest=function(){var s="",i;for(i=0;i<8;i++)s+='<ellipse cx="32" cy="34" rx="'+(25-i*2.6)+'" ry="'+(19-i*2)+'" fill="none" stroke="'+(i%2?"#e8b23e":"#f6cd63")+'" stroke-width="4" transform="rotate('+i*23+' 32 34)"/>';return s;};
A.elbows=function(){var s="",i;for(i=0;i<8;i++){var x=12+(i%3)*17+(i>5?8:0),y=22+Math.floor(i/3)*16;s+=L("M"+x+" "+(y+6)+"q0-12 12-9","#f2b632",7);}return s;};
A.parsley=function(c){c=c||"#2f9e44";var s=L("M32 60V30M32 46L18 30M32 42l15-16","#3f7d20",3);[[32,22],[18,26],[47,22],[24,16],[41,13]].forEach(function(q){s+=O(q[0]-4,q[1],6,5,c)+O(q[0]+4,q[1],6,5,c)+O(q[0],q[1]-5,6,5,c);});return s;};
A.mint=function(){return L("M32 60V20","#3f7d20",3)+leaf(32,26,0,"#10b981")+O(20,34,10,7,"#22b573")+O(44,34,10,7,"#22b573")+O(21,49,11,8,"#16a34a")+O(43,49,11,8,"#16a34a")+L("M14 34h14M36 34h14M15 49h14M36 49h14","#d1fae5",1);};
A.basil=function(){return L("M32 60V30","#3f7d20",3)+P("M32 34Q6 36 10 14q22-4 22 20Z","#2f8f2f")+P("M32 34q26 2 22-20q-22-4-22 20Z","#3aa63a")+P("M32 30q-14-12 0-26q14 14 0 26Z","#4cbb4c")+L("M32 30V10","#d9f99d",1);};
A.rosemary=function(){var s=L("M32 60Q28 34 36 6","#6b4a2a",3),i;for(i=0;i<9;i++){var y=52-i*5;s+=L("M31 "+y+"l-13-8M33 "+y+"l13-9","#3f6f4a",3);}return s;};
A.dried=function(c){var s=heap(c||"#6b8e3a"),i;for(i=0;i<18;i++)s+=L("M"+(16+i*19%32)+" "+(26+i*7%17)+"l3 "+(i%2?2:-2),i%2?"#3f5f20":"#a3bf6a",2);return s;};
A.buns=function(){return P("M8 44q0-26 24-26t24 26Z","#e0912f")+P("M8 46h48q0 10-10 10H18q-10 0-10-10Z","#d9822b")+O(24,28,2,1.4,"#fff4cc")+O(36,24,2,1.4,"#fff4cc")+O(42,34,2,1.4,"#fff4cc")+O(30,36,2,1.4,"#fff4cc");};
A.subroll=function(){return '<g transform="rotate(-20 32 32)">'+O(32,32,30,13,"#d9912f")+L("M16 26l8 8M28 24l8 9M40 25l7 8","#f7dca0",3)+'</g>';};
A.fingersb=function(){var s="";[10,26,42].forEach(function(x){s+=R(x,10,12,44,"#eec775",6)+O(x+4,22,1,1,"#fff")+O(x+8,34,1,1,"#fff")+O(x+4,44,1,1,"#fff");});return s;};
A.packet=function(c,d){return P("M14 12l5-4 6 4 7-4 7 4 6-4 5 4v42q0 4-4 4H18q-4 0-4-4Z",c,"#00000033")+R(18,22,28,22,"#fffdf5",4)+O(32,33,8,6,d||"#e0912f");};
A.box=function(c){return P("M18 14l6-8h16l6 8v44H18Z","#f8fafc","#94a3b8")+R(18,26,28,22,c,0)+O(32,37,8,7,"#ffffff");};
A.whites=function(){return P("M10 30h44q-2 28-22 28T10 30Z","#e0f2fe","#7aa7c7")+O(32,34,19,6,"#f8fdff")+O(26,32,5,2,"#ffffff")+P("M40 14q8-10 14 0q-2 10-14 0Z","#f3e2c0","#c9a66a");};
A.cchoc=function(c,h){var s=R(10,8,44,48,c,3),i,j;for(i=0;i<3;i++)for(j=0;j<3;j++)s+=R(13+i*13.5,11+j*15,12,13,h);return s;};
var K=[["condensed milk","tin","#1c7ed6"],["baking soda","packet","#e8590c","#fdba74"],["baking powder","packet","#1c7ed6","#93c5fd"],["white chocolate","cchoc","#efe0b0","#fbf1cf"],["dark chocolate","cchoc","#2b1208","#43200f"],["milk chocolate","cchoc","#8a5230","#a86b42"],
["egg white","whites"],["parmesan","wedge"],["mozzarella cheese","ball"],["mozzarella + cheddar","shreds","#fde047"],["cheddar or mozzarella","shreds","#fbbf24"],["cheese slice","slices"],
["chicken wing","wing"],["chicken leg","drum"],["chicken thigh","drum"],["chicken steak","fillet"],["cooked chicken","cooked"],["chicken filling","cooked"],
["sunflower seed","seeds","#6b7280","s"],["pumpkin seed","seeds","#4d7c0f","p"],["flax","seeds","#8a3f12"],["mixed seed","seeds","#b7791f"],
["fettuccine","nest"],["spaghetti","straight"],["noodle","noodle"],["macaroni","elbows"],
["fresh coriander + mint","mint"],["kasuri","dried","#7a9a3a"],["oregano","dried","#6b8e3a"],["thyme","dried","#8a9a5b"],["rosemary","rosemary"],["parsley","parsley","#2f9e44"],["basil","basil"],["coriander powder","powder","#b59a5a"],["dhaniya powder","powder","#b59a5a"],["coriander","parsley","#5cbf3a"],["mint","mint"],
["burger bun","buns"],["sub roll","subroll"],["ladyfinger","fingersb"],["lady finger biscuit","fingersb"],["digestive","biscuit","#c99655"],["whipping cream","box","#2563eb"],["nurpur cream","box","#16a34a"],["milk pack cream","box","#1d4ed8"],["mascarpone","tin","#e8b04a"],["margarine","box","#f59e0b"],["butter paper","paper"],["bread improver","tin","#16a34a"],["chocolate chips","chips"],["chocolate sauce","sauce","#4a2410"],["milk chocolate","choc"],["chocolate and water","choc"],["milk powder","powder","#fbf0cf"],["ginger powder","powder","#d9b477"],["elaichi","pods"],["illaichi","pods"],["kishmish","balls","#5b2a6b"],["apricot","balls","#f59e42"],["murabba","jar","#d9772b"],["oatmeal","grain","#d9c39a"],["pista","nuts","#9fbf5a"],["sprinkle","sprinkles"],["kunafa","pasta"],["oreo","biscuit","#3a2a24"],["bechamel","sauce","#e8dcb8"],["bbq","sauce","#6b2a10"],["oyster","sauce","#3b1d0f"],["yellow colour","sauce","#eab308"],["yellow food colour","sauce","#eab308"],["tomato paste","jar","#c81e1e"],["chilli paste or","sauce","#d9261c"],["chilli paste","jar","#4d8a22"],["peanut butter","jar","#b9824a"],["strong coffee","juice","#4a2c17"],["slurry + bread","powder","#e9c98c"],["corn flour slurry","juice","#f1ecdc"],["chicken stock","juice","#d9a441"],["beef stock","juice","#8a4b1f"],["pineapple ring","ring"],["puff pastry","sheet"],["spring onion","spring"],["ginger-garlic","jar","#e9d9a6"],["garlic-ginger","jar","#e9d9a6"],["ginger paste","jar","#d9b477"],["ginger","ginger"],["cherry syrup","sauce","#9f1239"],["cherr","cherry"],["sesame","seeds","#f1dfae"],["cardamom","pods"],["clove","cloves"],["sweet corn","corn"],["peas","balls","#4caf50"],["raisin","balls","#5b2a6b"],["olive oil","oil","#9aab2c"],["olive","olives"],["beans","beans"],["yogurt","tub","#ffffff"],["cream cheese","block"],["cottage cheese","block"],["jaggery","block","#a0621c"],["bay leaf","bay"],["chilli flake","flakes"],["crush","flakes"],["puff pastry","sheet"],["lasagna","sheet"],["sponge","sponge"],["peanut butter","jar","#b9824a"],["butter cream","cream"],["butter","butter"],["margarine","butter"],["yolk","yolk"],["egg","egg"],["condensed","tin"],["dry milk","powder","#fbf0cf"],["cream cheese","cream"],["cheese","cheese"],["mozzarella","cheese"],["mascarpone","cream"],["yogurt","cream"],["cream","cream"],["milk","milk"],["water","water"],["pineapple juice","juice","#fbbf24"],["lemon juice","juice","#fdf08a"],["stock","juice","#d9a441"],["coffee","powder","#6f4e37"],["syrup","sauce","#9f1239"],["honey","jar","#f59e0b"],["glucose","jar","#fef3c7"],["jam","jar","#b91c4a"],["ghee","jar","#facc15"],
["olive oil","oil","#9aab2c"],["oil","oil"],["soya","sauce","#3b1d0f"],["soy","sauce","#3b1d0f"],["vinegar","oil","#f3e3b0"],["worcester","sauce","#5b2a12"],["balsamic","sauce","#2a1508"],["essence","sauce","#5b3416"],["colour","sauce"],["ketchup","sauce"],["sriracha","sauce","#d9261c"],["mayo","jar","#fff3c4"],["mustard","jar","#e3a907"],["paste","jar","#d9b45f"],["sauce","sauce"],
["icing","powder","#ffffff"],["brown sugar","powder","#b4783c"],["jaggery","powder","#9a5518"],["sugar","grain","#ffffff"],["rice","grain","#eee9d6"],["oats","grain","#d9c39a"],["corn flour","powder","#fff6cf"],["besan","powder","#f4c542"],["bread crumb","powder","#d9a85f"],["flour","powder","#f8efdd"],["cocoa","powder","#6b3a22"],["chocolate","choc"],["baking","tin","#2563eb"],["yeast","powder","#d9b77a"],["eka","tin","#16a34a"],["gelatine","powder","#fde9c8"],["coconut","powder","#ffffff"],
["chicken powder","powder","#e8c56a"],["chinese salt","grain","#ffffff"],["salt","grain","#f8fafc"],["black pepper","powder","#4b4540"],["white pepper","powder","#e7dfcf"],["garlic powder","powder","#efe2bd"],["chilli powder","powder","#c81e1e"],["chilli flakes","powder","#d9361e"],["crush","powder","#d9361e"],["paprika","powder","#d9480f"],["haldi","powder","#e9a800"],["masala","powder","#8b4a1f"],["coriander powder","powder","#a3924a"],["dhaniya","powder","#a3924a"],["cumin","powder","#8a6a3f"],["zeera","powder","#8a6a3f"],["nutmeg","powder","#9a6a3a"],["cinnamon","powder","#a0522d"],
["keema","mince"],["mince","mince"],["chicken","chicken"],["wings","chicken"],["beef","meat"],["tomato","tomato"],["onion","onion"],["garlic","garlic"],["ginger","potato"],["potato","potato"],["carrot","carrot"],["bell pepper","capsicum","#e11d1d"],["capsicum","capsicum"],["jalapeno","chilli","#1f7a2e"],["green chil","chilli","#22a33a"],["chil","chilli"],["cucumber","cucumber"],["cabbage","cabbage"],["lettuce","lettuce"],["iceberg","lettuce"],["lemon","lemon"],["apple","apple"],["banana","banana"],["mushroom","mushroom"],["broccoli","broccoli"],
["coriander","herb"],["mint","herb"],["parsley","herb"],["basil","herb"],["oregano","herb"],["thyme","herb"],["rosemary","herb"],["herb","herb"],["leaf","herb"],["kasuri","herb"],["peas","nuts","#4caf50"],["beans","nuts","#5a9e3a"],["olive","nuts","#4d6b1f"],["corn","nuts","#f8cc2e"],["cherr","nuts","#c0182b"],["raisin","nuts","#5b2a6b"],["pistachio","nuts","#9fbf5a"],["seed","nuts","#a8976a"],["almond","nuts"],["walnut","nuts"],["peanut","nuts","#d9a96a"],["clove","nuts","#5b3a29"],["cardamom","nuts","#8fae6a"],["pineapple","ring"],["fruit","cocktail"],
["noodle","pasta"],["spaghetti","pasta"],["fettuccine","pasta"],["macaroni","pasta"],["lasagna","flat"],["tortilla","flat"],["shawarma","flat"],["biscuit","biscuit"],["ladyfinger","biscuit"],["bread","bread"],["bun","bread"],["baguette","bread"],["roll","bread"],["pastry","flat"],["sponge","bread"]];

function many(n,f){var s="",i;for(i=0;i<n;i++)s+=f(i);return s;}
function at(i){return [14+(i%3)*18+(i>5?9:0),22+Math.floor(i/3)*14];}
A.balls=function(c){return many(9,function(i){var q=at(i);return O(q[0],q[1],7,7,c);});};
A.corn=function(){return many(9,function(i){var q=at(i);return P("M"+(q[0]-6)+" "+(q[1]-5)+"h12l-3 11h-6Z","#fbd34d","#d97706");});};
A.seeds=function(c){return many(12,function(i){return O(14+i*13%37,18+i*19%31,5,2.6,c);});};
A.pods=function(){return many(5,function(i){return O(16+i*9,20+i*13%27,7,12,"#8fae6a")+L("M"+(16+i*9)+" "+(10+i*13%27)+"v20","#5f7d45",1);});};
A.cloves=function(){return many(5,function(i){var x=12+i*10,y=16+i*11%23;return L("M"+x+" "+y+"l4 24","#4a2a18",5)+O(x,y,6,6,"#6b3f24");});};
A.beans=function(){return many(5,function(i){return L("M"+(8+i*4)+" "+(14+i*8)+"q22 10 40-4","#4d9a2c",6);});};
A.olives=function(){return many(6,function(i){var q=at(i);return O(q[0],q[1]+6,9,8,i%2?"#2b2b22":"#6b8e23")+O(q[0],q[1]+6,2.5,2.5,"#e8d9a8");});};
A.cherry=function(){return L("M20 42Q24 18 40 8M44 46Q42 24 40 8","#4d7c0f",2.5)+O(20,46,12,12,"#be123c")+O(44,49,12,12,"#9f1239");};
A.spring=function(){return many(3,function(i){var x=20+i*11;return L("M"+x+" 40Q"+(x-4+i*4)+" 20 "+(x-10+i*10)+" 5","#2f9e44",5)+L("M"+x+" 40v14","#f4f7e8",6)+O(x,56,5,4,"#fbfbf0");});};
A.ginger=function(){return P("M8 38q2-12 16-8q2-16 12-10q6 4 0 14q18-6 22 6q2 12-18 8q4 12-8 10q-8-2-4-10Q10 52 8 38Z","#d9b477","#96703c")+L("M22 36v8M36 34l3 8M48 36v7","#a57d45",1.5);};
A.block=function(c){c=c||"#fffaf0";return P("M8 30L20 20h36L44 30Z","#fffef8","#d8ceb4")+P("M8 30h36v24H8Z",c,"#c9bd9c")+P("M44 30l12-10v24L44 54Z","#e5dcc4","#c9bd9c");};
A.tub=function(c){return P("M8 30h48q-2 28-24 28T8 30Z","#93c5fd","#3b82f6")+O(32,30,24,8,c||"#fff")+L("M20 30q12-7 24 0","#d8d4c4",2);};
A.bay=function(){return leaf(22,56,18,"#6b8e23")+leaf(40,56,38,"#7a9a35")+'<g transform="translate(30 58) scale(2)">'+leaf(0,0,5,"#5f7f1f")+'</g>';};
A.flakes=function(){return heap("#d9a066")+many(22,function(i){return R(14+i*17%34,26+i*7%18,4,3,i%4?"#c81e1e":"#f5d77a",1);});};
A.sheet=function(){return P("M6 22l40-8 12 30-40 10Z","#f3dc9b","#c9a34e")+L("M14 30l34-7M18 40l34-7","#dcbd6c",1.5);};
A.sponge=function(){return P("M8 30q24-14 48 0v20q-24 12-48 0Z","#f7e2a8","#c99a45")+O(32,30,24,8,"#e9c06a")+many(10,function(i){return O(14+i*13%37,42+i*3%9,1.5,1.5,"#d9b36a");});};
/* har saaman ki asal haalat: liquid, paste, powder, solid */
window.RL_FORM=function(name){var f=String(name).toLowerCase(),n=f.replace(/\(.*?\)/g,"").trim();
  if(/melted/.test(f)||/slurry(?!.*crumb)/.test(n))return "liquid";
  if(/peanut butter/.test(n))return "paste";
  if(/cream cheese|cottage cheese/.test(n))return "solid";
  if(/paste|mayo|yogurt|\bjam\b|mascarpone|ghee|butter cream|cream\b|^mustard$/.test(n))return "paste";
  if(/sauce|syrup|stock|\bwater\b|milk(?! powder)|\boil\b|juice|vinegar|essence|colour|honey|glucose|coffee(?! powder)|ketchup|sriracha/.test(n)&&!/dry milk|chocolate(?! syrup)/.test(n))return "liquid";
  if(/powder|flour|sugar|salt\b|\bsoda\b|yeast|cocoa|besan|gelatine|masala|paprika|cumin|haldi|nutmeg|cinnamon|pepper$|^(black|white) pepper|flakes|dry milk|crumb|crush|improver/.test(n)&&!/bell|bread slices|chicken tikka filling/.test(n))return "powder";
  return "solid";};
window.RL_CUTS=function(name){return window.RL_FORM(name)==="solid"&&!/egg|noodle|spaghetti|fettuccine|macaroni|rice|oats|peas|chips|seeds|corn|raisin|cardamom|cloves|bay leaf|biscuit|ladyfinger|shavings|mince|keema/i.test(name);};
window.RL_ART=window.ingredientIcon=function(name,size){var n=String(name).toLowerCase().replace(/\(.*?\)/g,""),k=K.filter(function(k){return n.indexOf(k[0])>-1;})[0]||["","powder"];if(n.trim()==="puff")k=["","sheet"];
  return '<svg viewBox="0 0 64 64" width="'+(size||40)+'" height="'+(size||40)+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+A[k[1]](k[2],k[3])+'</svg>';};
})();
