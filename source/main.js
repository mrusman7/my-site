/* Recipe Lab 2 - start */
(function(){
"use strict";
var RL=window.RL||{};
try{
  var f=document.getElementById("floaters");
  if(f){
    var em=["🍪","🍰","🥐","🍞","🥫","🥗","🍝","🍔","🧁","🥚","🧈","🍋"],h="",i;
    for(i=0;i<14;i++){h+='<span style="left:'+((i*7+3)%96)+"%;animation-delay:-"+((i*3.3)%24).toFixed(1)+"s;animation-duration:"+(22+(i%5)*5)+"s;font-size:"+(22+(i%4)*9)+'px">'+em[i%em.length]+"</span>";}
    f.innerHTML=h;
  }
}catch(e){}
function fail(){var b=document.getElementById("bootfail");if(b)b.style.display="block";}
try{RL.render();}catch(e){fail();}
setTimeout(function(){var a=document.getElementById("app");if(!a||!a.innerHTML||a.innerHTML.length<50)fail();},1500);
})();
