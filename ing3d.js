/* v69: a recognisable 3D model for every ingredient in Chef Guru. window.RL_ING(name, group, helpers) */
(function(){
var P,g;
function B(c,x,y,z,w,h,d){return P.box(c,x,y,z,w,h,d,g);}
function S(c,x,y,z,r,sx,sy,sz){var m=P.ball(c,x,y,z,r,g,1);m.scale.x*=sx||1;m.scale.y*=sy||1;m.scale.z*=sz||1;return m;}
function C(c,x,y,z,r,h){return P.cyl(c,x,y,z,r,h,g);}
function K(c,x,y,z,r,h){return P.cone(c,x,y,z,r,h,g);}
function rz(m,a){m.rotation.z=a;return m;} function ry(m,a){m.rotation.y=a;return m;} function rx(m,a){m.rotation.x=a;return m;}
function ring(n,rad,f){for(var i=0;i<n;i++){var a=i/n*Math.PI*2;f(Math.cos(a)*rad,Math.sin(a)*rad,i,a);}}
function heap(n,rad,f){for(var i=0;i<n;i++){var a=i*2.4,d=rad*Math.sqrt((i+.5)/n);f(Math.cos(a)*d,Math.sin(a)*d,i,a,1-d/rad);}}
/* containers */
function dish(c){C(c||'#f8fafc',0,.07,0,.33,.12);}
function mound(col,h){dish();S(col,0,.14,0,.27,1,h||.6,1);}
function grains(col,n,len,th,base){dish();S(base||col,0,.12,0,.27,1,.4,1);heap(n,.24,function(x,z,i,a,t){ry(B(col,x,.2+t*.08,z,len,th,th),a*1.7);});}
function beads(col,n,r,sy){dish();heap(n,.24,function(x,z,i,a,t){S(Array.isArray(col)?col[i%col.length]:col,x,.16+t*.1,z,r,1,sy||1,1);});}
function bottle(liq,cap){C(liq,0,.24,0,.17,.46);K(liq,0,.55,0,.17,.16);C(liq,0,.66,0,.065,.1);C(cap||'#1d4ed8',0,.75,0,.085,.08);C('#ffffff',0,.24,0,.176,.18);C(liq,0,.24,.0,.178,.07);}
function jar(fill,lid){C(fill,0,.24,0,.23,.44);C('#ffffff',0,.24,0,.236,.17);C(fill,0,.24,0,.239,.06);C(lid,0,.5,0,.2,.09);}
function carton(body,band){B(body,0,.31,0,.34,.6,.3);rz(B(body,-.08,.67,0,.2,.03,.3),.6);rz(B(body,.08,.67,0,.2,.03,.3),-.6);B(band,0,.28,0,.345,.2,.305);}
function cup(liq){C('#f1f5f9',0,.2,0,.22,.38);C(liq,0,.4,0,.2,.03);var h=P.ring('#f1f5f9',.24,.2,0,.1,g);h.rotation.set(0,0,0);}
function packet(col,label){B(col,0,.28,0,.44,.54,.18);B('#e5e7eb',0,.57,0,.44,.05,.04);B(label||'#ffffff',0,.28,.095,.3,.2,.01);}
function sack(col,powder){C(col,0,.22,0,.24,.42);S(col,0,.44,0,.24,1,.35,1);S(powder,0,.5,0,.18,1,.6,1);B('#b45309',0,.22,.245,.22,.14,.01);}
function block(col,wrap){B(wrap||'#fde68a',-.14,.14,0,.3,.24,.34);B(col,.14,.14,0,.28,.22,.32);B('#b45309',-.14,.14,.175,.2,.08,.005);}
function slab(col,top){B(col,0,.12,0,.6,.2,.46);if(top)B(top,0,.235,0,.56,.04,.42);}
/* produce */
function leafy(a,b){ring(7,.17,function(x,z,i,an){var m=S(i%2?a:b,x,.2,z,.19,1,.28,.65);m.rotation.y=-an;m.rotation.z=.45;});S(b,0,.28,0,.14,1,.8,1);}
function herb(col){ring(6,.1,function(x,z,i){rz(ry(C('#4d7c0f',x*.6,.2,z*.6,.014,.4),i),x*1.8);S(col,x*1.6,.44,z*1.6,.085,1,.45,1);S(col,x,.36,z,.065,1,.45,1);});}
function chilli(col,n){for(var i=0;i<n;i++){var x=(i-(n-1)/2)*.17;var s=P.grp(x,.1,0,g);s.rotation.y=.5-i*.35;var a=P.ball(col,0,0,0,.085,s,1);a.scale.x*=3;P.cyl('#3f7d20',-.28,.04,0,.025,.1,s).rotation.z=.9;P.ball(col,.24,0,0,.045,s,1);}}
function pepper3(){[['#dc2626',-.2,0],['#16a34a',.2,0],['#facc15',0,-.22]].forEach(function(p){ring(4,.06,function(x,z){S(p[0],p[1]+x,.22,p[2]+z,.12,1,1.5,1);});C('#3f6212',p[1],.43,p[2],.025,.1);});}
function egg(x,y,z,col){S(col||'#f3d3ab',x,y,z,.12,1,1.35,1);}
function eggCarton(){B('#b9966a',0,.07,0,.62,.12,.44);egg(-.16,.22,.08);egg(.16,.22,.08);egg(-.16,.22,-.1,'#e9bf8f');egg(.16,.22,-.1,'#fbe8cf');}
function yolks(n){dish();heap(n||3,.15,function(x,z){S('#fbbf24',x,.18,z,.1,1,.7,1);S('#fde68a',x-.03,.23,z+.03,.025);});}
function whites(){dish('#93c5fd');S('#f8fafc',0,.13,0,.27,1,.35,1);S('#ffffff',.06,.19,.03,.09,1,.7,1);}
function drumstick(col){var s=P.grp(0,.18,0,g);s.rotation.z=.5;P.ball(col,-.12,0,0,.2,s,.8);P.cyl(col,.08,0,0,.1,.24,s).rotation.z=Math.PI/2;P.cyl('#fbf1df',.28,0,0,.04,.2,s).rotation.z=Math.PI/2;P.ball('#fbf1df',.38,0,.04,.055,s,1);P.ball('#fbf1df',.38,0,-.04,.055,s,1);}
function tray(){C('#cbd5e1',0,.04,0,.34,.06);}
function fillets(col,line){tray();[[-.1,.02],[.12,-.04]].forEach(function(p){ry(S(col,p[0],.14,p[1],.17,.75,.55,1.5),.3);});ry(B(line,-.1,.235,.02,.02,.01,.3),.3);ry(B(line,.12,.235,-.04,.02,.01,.3),.3);}
function mince(col){tray();heap(34,.25,function(x,z,i,a,t){rz(ry(C(col,x,.1+t*.13,z,.025,.14),a),1.57+(i%3-1)*.5);});}
function loaf(){S('#c98b43',-.05,.2,0,.24,1.35,.85,.9);B('#f8e1b0',.28,.2,0,.06,.34,.34);B('#c98b43',.28,.39,0,.07,.06,.34);[-.15,0].forEach(function(x){ry(B('#f3d9a4',x,.4,0,.05,.02,.24),.5);});}
function slices(){[0,1,2].forEach(function(i){var x=(i-1)*.13,z=(1-i)*.1,y=.02+i*.012;B('#b97a33',x,y+.17,z,.34,.34,.05);S('#b97a33',x,y+.33,z,.19,1,.6,.14);B('#fbe8bd',x,y+.17,z+.028,.29,.3,.008);S('#fbe8bd',x,y+.31,z+.026,.16,1,.6,.07);});}
function buns(col){[[-.16,0],[.17,.02]].forEach(function(p){S(col||'#d9953f',p[0],.15,p[1],.18,1,.8,1);heap(6,.1,function(x,z){S('#fff1c9',p[0]+x,.29,p[1]+z,.018);});});}
function flat(col,spot){[0,1,2].forEach(function(i){C(col,0,.04+i*.045,0,.33,.035);});heap(7,.24,function(x,z){S(spot,x,.15,z,.04,1,.2,1);});}
function sticks(col,n){for(var i=0;i<n;i++)rz(ry(C(col,(i-n/2)*.06,.07+(i%2)*.06,0,.035,.5),i*.15),1.57);}
function pasta(kind){dish();if(kind==='spag'){for(var i=0;i<16;i++)rx(C('#f3cf6a',(i%6-2.5)*.035,.16+(i%3)*.035,0,.011,.56),1.57);B('#b91c1c',0,.2,0,.25,.13,.08);}
 else if(kind==='lasagna'){[0,1,2,3].forEach(function(i){ry(B(i%2?'#f6d67a':'#eec459',0,.15+i*.045,0,.52,.03,.34),i*.06);});}
 else if(kind==='elbow'){heap(16,.22,function(x,z,i,a){var t=P.ring('#f2c14e',x,.18+(i%3)*.04,z,.055,g);t.rotation.set(i,a,i*.7);});}
 else{heap(8,.17,function(x,z,i){var t=P.ring(i%2?'#f6d57a':'#efc35a',x,.17+(i%3)*.05,z,.11,g);t.rotation.set(1.57+Math.sin(i)*.6,i,0);});}}
function cheese(){var c='#fbbf24';B(c,0,.16,0,.54,.28,.34);[[-.16,.18],[.05,.1],[.17,.22]].forEach(function(p){S('#d97706',p[0],p[1],.172,.045,1,1,.25);});[[-.12,.04],[.13,-.07]].forEach(function(p){S('#d97706',p[0],.302,p[1],.045,1,.25,1);});}
function mozz(){dish();S('#fffdf5',-.08,.22,0,.17,1,.85,1);heap(18,.12,function(x,z,i,a){ry(B('#fef3c7',x+.16,.16+(i%3)*.03,z,.13,.015,.02),a);});}
function choco(col){ry(B(col,0,.1,0,.58,.1,.4),.25);var s=P.grp(0,.17,0,g);s.rotation.y=.25;for(var i=0;i<3;i++)for(var j=0;j<2;j++)P.box(col,-.18+i*.18,0,-.09+j*.18,.15,.05,.15,s);}
function biscuits(col,cream){[0,1,2,3].forEach(function(i){var y=.05+i*.085;C(col,(i%2)*.03,y,0,.24,.05);if(cream)C(cream,(i%2)*.03,y+.035,0,.22,.025);});}
function lemonF(col){S(col,-.08,.2,0,.19,1.25,1,1);S(col,-.33,.2,0,.04);rz(C(col,.2,.08,.12,.14,.07),0);C('#fef9c3',.2,.12,.12,.115,.02);ring(6,.06,function(x,z,i,a){ry(B('#fde047',.2+x,.133,.12+z,.08,.006,.018),-a);});}
var SPICE=[[/black pepper|peppercorn/,'#3f3a36'],[/white pepper/,'#d6ccb4'],[/turmeric|haldi|yellow/,'#eab308'],[/paprika/,'#c2410c'],[/chil+i|mirch/,'#b91c1c'],[/cinnamon/,'#92400e'],[/cumin|zeera/,'#8a6a3a'],[/coriander|dhaniya/,'#a3863f'],[/garam masala|tikka|masala/,'#7c4a21'],[/ginger/,'#d6b56c'],[/garlic/,'#e7d8ae'],[/nutmeg/,'#8b5e34'],[/coffee|cocoa/,'#5b3418'],[/red colou?r/,'#dc2626'],[/oregano|thyme|basil|methi|rosemary|parsley/,'#5f7a2a']];
function shaker(col){C('#e0f2fe',0,.22,0,.17,.4);C(col,0,.18,0,.178,.28);C('#b91c1c',0,.47,0,.18,.09);[-.06,.06].forEach(function(x){C('#fecaca',x,.52,0,.018,.01);});heap(9,.12,function(x,z){S(col,x+.22,.03,z+.15,.025);});}
/* ordered rules: first match wins */
var R=[
[/butter paper/,function(){ry(C('#f5e6c8',0,.14,0,.13,.5),0).rotation.z=1.57;B('#fbf0d8',.05,.02,.18,.46,.01,.3);}],
[/biscuit filling|chicken filling/,function(){mound('#d99a62',.7);heap(14,.2,function(x,z,i){B(i%2?'#6fbf4a':'#e8523f',x,.3,z,.05,.05,.05);});}],
[/egg white/,whites],[/yolk/,function(){yolks(3);}],[/eggs? \+|bread crumbs/,function(){grains('#d99a3d',40,.045,.035,'#c7842f');}],
[/\begg|anda/,eggCarton],
[/sponge/,function(){slab('#f2c66d','#d9953f');B('#fff3e0',0,.12,0,.605,.04,.465);}],
[/oreo/,function(){biscuits('#2b1a12','#ffffff');}],[/lady ?finger/,function(){sticks('#e9b766',6);}],[/biscuit|wheatable/,function(){biscuits('#c98f4b');}],
[/burger bun|sub roll/,function(k){if(/sub/.test(k))[-.13,.14].forEach(function(z){S('#d9953f',0,.14,z,.13,2.4,.9,.9);});else buns();}],
[/bread slice|^bread$/,function(k){k==='bread'?loaf():slices();}],[/bread improver/,function(){packet('#1d4ed8','#fde68a');}],
[/tortilla|wrap|shawarma bread/,function(){flat('#f0d9a8','#c99a57');}],
[/kunafa/,function(){dish();heap(40,.24,function(x,z,i,a,t){ry(B(i%2?'#e8b04a':'#f3cd7a',x,.14+t*.14,z,.17,.014,.014),a*2.3);});}],
[/puff/,function(){[0,1,2,3,4].forEach(function(i){B(i%2?'#fbe7b0':'#efcf85',0,.04+i*.04,0,.56,.035,.4);});}],
[/spaghetti/,function(){pasta('spag');}],[/lasagn/,function(){pasta('lasagna');}],[/macaroni/,function(){pasta('elbow');}],[/fettuc|noodle/,function(){pasta('nest');}],
[/stock|bouillon|chicken powder/,function(k){/powder/.test(k)?packet('#facc15','#dc2626'):carton('#fef3c7',/beef/.test(k)?'#7f1d1d':'#f59e0b');}],
[/tikka masala/,function(){jar('#c2410c','#7f1d1d');}],
[/mince|keema/,function(k){mince(/chicken/.test(k)?'#efb0a0':'#b23b3b');}],
[/wing/,function(){tray();[-.12,.13].forEach(function(x,i){var s=P.grp(x,.14,(i-.5)*.1,g);s.rotation.y=i?2.4:.5;P.ball('#eeb79a',0,0,0,.1,s,.7);P.ball('#eeb79a',.13,0,.07,.07,s,.7);P.ball('#eeb79a',.2,0,.18,.045,s,.7);});}],
[/leg|thigh|drum/,function(){drumstick('#e9a88e');}],
[/chicken/,function(k){fillets(/cooked/.test(k)?'#d9a05a':'#f0b6a2',/cooked/.test(k)?'#8a5a24':'#fbe0d6');}],
[/beef|meat|mutton/,function(){tray();S('#a8262f',0,.17,0,.25,1.2,.5,.95);[-.1,.06,.15].forEach(function(x,i){ry(B('#f6dada',x,.295,(i-1)*.08,.02,.008,.22),.6+i*.4);});}],
[/cheese slice/,function(){[0,1,2,3].forEach(function(i){ry(B(i%2?'#fbbf24':'#fcd34d',0,.04+i*.035,0,.46,.025,.46),i*.12);});}],
[/cottage cheese/,function(){dish();heap(24,.23,function(x,z,i,a,t){ry(B('#fffdf0',x,.16+t*.1,z,.08,.08,.08),a);});}],
[/mozzarella/,mozz],[/parmesan/,function(){var s=K('#f3dd93',-.06,.2,0,.24,.36);s.scale.z*=.6;grains('#fbefb8',16,.07,.008);}],
[/cream cheese|mascarpone/,function(){carton('#eff6ff','#1d4ed8');}],[/cheddar|^cheese/,cheese],
[/peanut butter/,function(){jar('#b7791f','#dc2626');}],[/butter ?cream/,function(){dish('#e98aa8');[[.23,.17],[.18,.26],[.12,.34],[.06,.41]].forEach(function(p){S('#fff3d6',0,p[1],0,p[0],1,.55,1);});}],
[/margarine/,function(){block('#fde68a','#16a34a');}],[/ghee/,function(){jar('#f5b82e','#15803d');}],[/butter(?!milk)/,function(){block('#fde047');}],
[/whipp|whipping cream/,function(){carton('#fdf2f8','#db2777');}],[/condensed|milkmaid/,function(){C('#cbd5e1',0,.22,0,.21,.4);C('#1d4ed8',0,.22,0,.216,.22);C('#e5e7eb',0,.43,0,.19,.02);}],
[/dry milk|milk powder/,function(){jar('#fefce8','#2563eb');}],[/malt/,function(){jar('#c9a063','#7c2d12');}],
[/milk chocolate/,function(){choco('#8b5a32');}],[/white chocolate/,function(){choco('#fff1c9');}],[/chocolate sauce/,function(){bottle('#4a2413','#a16207');}],
[/rafaello/,function(){heap(5,.18,function(x,z,i){S('#fffaf0',x,i?.12:.3,z,.11);});}],
[/chip/,function(){dish();heap(22,.23,function(x,z,i,a,t){K('#4a2413',x,.17+t*.09,z,.055,.08);});}],
[/chocolate/,function(){choco('#4a2413');}],
[/cream|nurpur|milk pack/,function(){carton('#ffffff','#f59e0b');}],
[/yogurt.*milk|milk.*yogurt|^yogurt/,function(){C('#f8fafc',0,.18,0,.24,.34);S('#ffffff',0,.36,0,.22,1,.3,1);C('#16a34a',0,.18,0,.246,.12);}],
[/mustard paste|mustard sauce|^mustard/,function(){bottle('#d9a404','#dc2626');}],
[/milk/,function(){carton('#ffffff','#2563eb');}],
[/coconut/,function(){grains('#ffffff',46,.06,.012);}],
[/gela?tine?/,function(){packet('#fde68a','#f97316');}],[/glucose/,function(){jar('#dbeafe','#0ea5e9');}],[/honey/,function(){jar('#f59e0b','#facc15');}],
[/jaggery/,function(){K('#a8621f',-.08,.18,0,.22,.32);B('#b9742c',.2,.08,.1,.16,.14,.16);}],
[/murabba/,function(k){jar(/carrot/.test(k)?'#ea580c':/apple/.test(k)?'#b9d45a':'#c2410c','#92400e');}],[/^jam/,function(){jar('#be123c','#ef4444');}],
[/brown sugar/,function(){mound('#a86a2c',.7);heap(10,.18,function(x,z){B('#c98a44',x,.3,z,.035,.035,.035);});}],
[/icing sugar/,function(){sack('#f9a8d4','#ffffff');}],[/sugar/,function(){dish();heap(26,.22,function(x,z,i,a,t){ry(B(i%3?'#ffffff':'#dbeafe',x,.15+t*.12,z,.06,.06,.06),a);});}],
[/corn ?flour slurry|slurry/,function(){cup('#f3ead0');}],[/corn flour/,function(){packet('#facc15','#16a34a');}],[/flour/,function(){sack('#d6b98c','#fdfaf0');}],
[/semolina/,function(){grains('#eac56a',46,.03,.025);}],[/oat/,function(){dish();heap(30,.23,function(x,z,i,a,t){rz(S(i%2?'#dcc08a':'#c9a66b',x,.16+t*.1,z,.06,1,.3,.75),(i%5-2)*.3);});}],
[/flax/,function(){beads(['#8a4b23','#a35d2c'],40,.035,.5);}],[/sesame/,function(){beads(['#f7e7bd','#fff3d6'],46,.03,.5);}],[/pumpkin seed/,function(){beads('#5b8c3a',22,.055,.35);}],[/sunflower/,function(){beads(['#cbbd8f','#8f8a6a'],28,.045,.45);}],[/mixed seed/,function(){beads(['#f7e7bd','#5b8c3a','#8a4b23','#cbbd8f'],36,.045,.5);}],
[/almond/,function(){dish();heap(14,.22,function(x,z,i,a,t){ry(S('#a9673a',x,.17+t*.1,z,.06,1.6,.7,1),a*1.4);});}],
[/walnut/,function(){dish();heap(8,.2,function(x,z,i,a,t){[-.04,.04].forEach(function(d){S('#9a6a3a',x+d,.19+t*.09,z,.065,.8,.9,1.2);});});}],
[/pista/,function(){beads(['#7da33c','#a5bf5c','#8a6a3a'],22,.055,.75);}],[/kishmish|raisin/,function(){beads(['#5a2a1e','#7a3b22','#a8772f'],30,.05,.7);}],
[/cardamom|elaichi|illaichi/,function(){dish();heap(11,.2,function(x,z,i,a){ry(S('#8aa85a',x,.17,z,.05,1.7,1,1),a);});}],[/clove/,function(){dish();heap(14,.2,function(x,z,i,a){rz(C('#5b3418',x,.17,z,.018,.13),1.4);S('#7a4526',x+.06,.17,z,.035);});}],
[/bay leaf/,function(){[-.5,.1,.7].forEach(function(a,i){ry(S('#6b8e3a',(i-1)*.1,.05+i*.03,0,.09,3,.12,1.2),a);});}],
[/flaky salt|^salt$|chinese salt/,function(){grains('#ffffff',20,.05,.035,'#e2e8f0');}],
[/baking powder/,function(){C('#dc2626',0,.24,0,.2,.44);C('#ffffff',0,.24,0,.206,.18);C('#b91c1c',0,.49,0,.21,.06);}],[/baking soda/,function(){packet('#f97316','#ffffff');}],
[/yeast/,function(){packet('#eab308','#b91c1c');beads('#c9a063',14,.025);}],[/eka/,function(){packet('#0d9488','#ffffff');}],
[/essence|vanilla/,function(){C('#5b3418',0,.18,0,.12,.34);C('#fef3c7',0,.17,0,.124,.15);C('#111827',0,.41,0,.065,.12);rz(C('#3a2414',.22,.22,0,.018,.5),.5);}],
[/colou?r/,function(k){var c=/red/.test(k)?'#dc2626':'#facc15';C(c,0,.16,0,.11,.3);K('#ffffff',0,.38,0,.08,.14);S(c,0,.47,0,.035);}],
[/coffee powder|coffee$|strong coffee/,function(k){if(/strong/.test(k))cup('#3b1f10');else{jar('#5b3418','#111827');heap(6,.1,function(x,z){S('#4a2413',x+.25,.04,z+.15,.045,1.4,.7,1);});}}],
[/cocoa/,function(){mound('#6b3a1f',.7);}],[/sprinkle/,function(){dish();heap(40,.24,function(x,z,i,a,t){ry(B(['#ef4444','#facc15','#22c55e','#3b82f6','#ec4899'][i%5],x,.15+t*.12,z,.07,.02,.02),a*2);});}],
[/cherr/,function(){[[-.13,0],[.11,.05],[0,-.14]].forEach(function(p){S('#b0102f',p[0],.13,p[1],.12);rz(C('#3f7d20',p[0]+.03,.31,p[1],.012,.18),-.35);});}],
[/fruit cocktail/,function(){dish('#93c5fd');heap(18,.22,function(x,z,i,a,t){ry(B(['#ef4444','#facc15','#fb923c','#84cc16','#fff3c4'][i%5],x,.17+t*.1,z,.1,.1,.1),a);});}],
[/pineapple juice/,function(){carton('#fde047','#65a30d');}],[/lemon juice/,function(){bottle('#fde047','#16a34a');}],
[/pineapple/,function(){[0,1,2].forEach(function(i){var t=P.ring('#facc15',i*.05-.05,.07+i*.09,0,.17,g);t.scale.z*=2.5;});}],
[/vinegar or lemon|^lemon/,function(){lemonF('#facc15');}],
[/apricot/,function(){[-.15,.14].forEach(function(x){S('#fb923c',x,.16,0,.15,1,1,.95);C('#5b3418',x,.31,0,.012,.06);B('#ea580c',x,.18,.14,.012,.22,.01);});}],
[/apple/,function(){S('#dc2626',0,.25,0,.25,1.05,.95,1.05);rz(C('#5b3418',.01,.52,0,.02,.14),-.25);rz(S('#4d9a2a',.11,.53,0,.07,1.5,.3,.8),.4);}],
[/banana/,function(){[-.07,.09].forEach(function(z,j){for(var i=-3;i<=3;i++)S(Math.abs(i)===3?'#6b4a1a':'#facc15',i*.09,.09+i*i*.022+j*.02,z,Math.abs(i)===3?.045:.085,1.2,1,1);});}],
[/tomato paste/,function(){C('#b91c1c',0,.2,0,.18,.38);C('#facc15',0,.2,0,.186,.14);C('#e5e7eb',0,.4,0,.17,.02);}],
[/tomato/,function(){[[-.14,0],[.17,.06]].forEach(function(p,i){var r=i?.15:.19;S('#e11d2e',p[0],r,p[1],r,1.05,.88,1.05);ring(5,.05,function(x,z,j,a){ry(B('#3f7d20',p[0]+x,r*1.9,p[1]+z,.1,.015,.03),-a);});});}],
[/potato/,function(){[[-.15,.15,0,.4],[.16,.14,.05,-.5],[0,.32,-.03,.1]].forEach(function(p){ry(S('#b98a4e',p[0],p[1],p[2],.15,1.35,.95,1),p[3]);S('#7a5530',p[0]+.05,p[1]+.1,p[2]+.09,.016);});}],
[/spring onion/,function(){[-.07,0,.07].forEach(function(z,i){S('#ffffff',-.22,.07+i*.01,z,.055,1.5,1,1);rz(C('#a3c96a',-.04,.08+i*.01,z,.032,.24),1.57);rz(C('#3f8f2a',.22,.09+i*.02,z,.024,.34),1.5);});}],
[/caramelised onion/,function(){dish();heap(22,.2,function(x,z,i,a,t){var r=P.ring(i%2?'#a8621f':'#c98a3a',x,.15+t*.08,z,.07,g);r.rotation.set(1.57+Math.sin(i),a,0);});}],
[/onion/,function(){S('#8e3a72',0,.24,0,.25,1.05,.95,1.05);K('#d9b48a',0,.52,0,.06,.14);ring(6,.255,function(x,z,i,a){ry(B('#c77bab',x*.96,.24,z*.96,.012,.3,.012),-a);});}],
[/garlic(-| )ginger|ginger(-| )garlic|paste|sriracha.*paste/,function(k){jar(/chil|sriracha/.test(k)?'#b91c1c':/mustard/.test(k)?'#d9a404':'#e3cf8f','#65a30d');}],
[/garlic mayo/,function(){jar('#fff3cf','#65a30d');}],
[/garlic$/,function(){ring(6,.09,function(x,z){S('#f5efe2',x,.17,z,.11,1,1.35,1);});K('#e9dcc3',0,.38,0,.07,.16);S('#f5efe2',.26,.06,.14,.07,.8,.8,1.4);}],
[/ginger$/,function(){[[0,.12,0,.14,1.7],[.17,.18,.05,.09,1.2],[-.14,.2,-.04,.08,1],[.02,.24,0,.07,1]].forEach(function(p){S('#d2a85f',p[0],p[1],p[2],p[3],p[4],.9,1);});}],
[/green chil|jalape/,function(k){chilli('#3f8f2a',3);}],[/^red chil+ies?$/,function(){chilli('#c8102e',3);}],
[/capsicum|bell pepper/,pepper3],
[/cucumber/,function(){var s=P.grp(-.04,.13,-.06,g);s.rotation.y=.35;var b=P.ball('#2f7d32',0,0,0,.12,s,1);b.scale.x*=2.9;heap(10,.08,function(x,z,i){P.ball('#7fb86a',-.25+i*.055,.1,(i%3-1)*.05,.014,s,1);});[0,1].forEach(function(i){C('#2f7d32',.1+i*.15,.03+i*.01,.2,.11,.045);C('#dcf2c4',.1+i*.15,.056+i*.01,.2,.09,.015);});}],
[/carrot/,function(){[-.09,.11].forEach(function(z,i){var s=P.grp(0,.09,z,g);s.rotation.y=(i-.5)*.3;P.cone('#f97316',.03,0,0,.1,.52,s).rotation.z=-Math.PI/2;[-.04,.02,.07].forEach(function(d){P.cyl('#4d9a2a',-.29,.04,d,.012,.16,s).rotation.z=.9;});});}],
[/lettuce|iceberg/,function(){leafy('#86c94f','#b5df72');}],[/cabbage/,function(){S('#a9d18a',0,.25,0,.26);[-1,1].forEach(function(d){rz(S('#c5e3a4',d*.17,.2,0,.2,.35,1,1),d*.35);});B('#e7f3d5',0,.25,.262,.018,.36,.006);}],
[/broccoli/,function(){C('#9ccc65',0,.15,0,.09,.28);[[0,.43,0,.16],[-.17,.34,0,.13],[.17,.34,0,.13],[0,.34,.15,.12],[0,.34,-.15,.12]].forEach(function(p){S('#2f7d32',p[0],p[1],p[2],p[3]);});}],
[/mushroom/,function(){[[-.14,.04,1],[.17,-.02,.75]].forEach(function(p){var k=p[2];C('#f3e9d8',p[0],.13*k,p[1],.07*k,.24*k);S('#b98a63',p[0],.28*k,p[1],.17*k,1,.65,1);});}],
[/sweet corn|corn$/,function(){beads(['#facc15','#fde047'],36,.055,.9);}],[/^peas/,function(){beads(['#4d9a2a','#6fbf4a'],30,.06);}],[/^beans/,function(){dish();heap(20,.22,function(x,z,i,a,t){ry(S('#9b2c2c',x,.17+t*.09,z,.05,1.6,.9,1),a);});}],
[/olive oil/,function(){bottle('#a3a62a','#365314');}],[/olives/,function(){dish();heap(12,.2,function(x,z,i,a,t){ry(S(i%3?'#1f2a12':'#6b7f2a',x,.18+t*.1,z,.065,1.35,1,1),a);});}],
[/coriander powder|dhaniya powder|parsley powder/,function(){shaker('#a3863f');}],
[/fresh coriander|^coriander$|mint|parsley|basil(?!.*dry)|rosemary|thyme/,function(k){if(/\+|dry/.test(k))shaker('#5f7a2a');else herb(/mint/.test(k)?'#2faa5a':/basil/.test(k)?'#2f8f2f':/rosemary/.test(k)?'#4a6b3a':'#3f9e3a');}],
[/crush|flakes/,function(){grains('#b91c1c',44,.04,.015,'#9f1d1d');}],
[/oil/,function(k){bottle('#f2c230',/fry/.test(k)?'#dc2626':'#16a34a');}],
[/balsamic/,function(){bottle('#3b1218','#111827');}],[/soya|soy|worcester|oyster/,function(k){bottle(/oyster/.test(k)?'#4a2610':'#2a130c','#dc2626');}],[/vinegar/,function(){bottle('#dbeafe','#dc2626');}],
[/ketchup|chilli sauce|hot sauce|sriracha|bbq/,function(k){var c=/bbq/.test(k)?'#5b1d10':'#c81e1e';C(c,0,.23,0,.16,.42);K(c,0,.5,0,.16,.14);K('#16a34a',0,.66,0,.06,.16);C('#ffffff',0,.23,0,.167,.15);}],
[/mayo/,function(){jar('#fff6d5','#2563eb');}],[/bechamel|sauce/,function(){dish('#93c5fd');S('#fbf0d0',0,.14,0,.28,1,.3,1);rz(C('#b9bec7',.2,.3,0,.022,.4),-.7);}],
[/water/,function(k){cup(/warm/.test(k)?'#7dd3fc':'#38bdf8');if(/chocolate/.test(k))choco('#4a2413');}],
[/basmati|rice/,function(){grains('#fffdf2',60,.07,.018);}]
];
window.RL_ING=function(name,group,helpers){
  var k=String(name).toLowerCase().replace(/\(.*?\)|\)/g,"").replace(/\s+/g," ").trim();P=helpers;g=group;
  for(var i=0;i<R.length;i++)if(R[i][0].test(k)){R[i][1](k);return true;}
  for(var j=0;j<SPICE.length;j++)if(SPICE[j][0].test(k)){shaker(SPICE[j][1]);return true;}
  if(/powder|spice|herb/.test(k)){shaker('#9a6a3a');return true;}
  return false;
};
/* what is being chopped in this step */
var CUT=[["cucumber","#2f7d32","#dcf2c4",1],["carrot","#f97316","#fdba74",1],["banana","#facc15","#fef3c7",1],["spring onion","#3f8f2a","#d9f99d",1],["onion","#8e3a72","#f6e4f0",1],["tomato","#e11d2e","#fb7185",1],["potato","#b98a4e","#f7e7b5",0],["capsicum","#16a34a","#86efac",0],["bell pepper","#dc2626","#fca5a5",0],["cabbage","#a9d18a","#e7f3d5",0],["lettuce","#86c94f","#b5df72",0],["mushroom","#b98a63","#f3e9d8",0],["chicken","#f0b6a2","#f8cdbd",0],["beef","#a8262f","#c4464d",0],["butter","#fde047","#fde047",0],["chocolate","#4a2413","#6b3a1f",0],["apple","#dc2626","#fef3c7",0],["strawberr","#dc2626","#fb7185",1],["lemon","#facc15","#fef9c3",1],["garlic","#f5efe2","#f5efe2",0],["ginger","#d2a85f","#f3e1a8",0],["almond","#a9673a","#f6e1c3",0],["bread","#c98b43","#fbe8bd",0],["dough","#f0d596","#f7e4b5",0]];
window.RL_CUT=function(step){
  var t=String(step).toLowerCase(),best=null,at=1e9;
  CUT.forEach(function(c){var i=t.indexOf(c[0]);if(i>-1&&i<at){at=i;best=c;}});
  return best&&{name:best[0],skin:best[1],flesh:best[2],round:!!best[3]};
};
})();
