/* v11: smooth mouse tilt (eased every frame) + recipe open animation */
(function(){
"use strict";
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var SEL=".rc,.stat,.hv,.toccard,.tc,.st",cur=null,live=new Map(),raf=0;
function frame(){
  raf=0;
  live.forEach(function(s,c){
    s.x+=(s.tx-s.x)*.12;s.y+=(s.ty-s.y)*.12;s.k+=(s.tk-s.k)*.12;
    var rest=!s.tk&&s.k<.01;
    if(rest||!c.isConnected){c.style.removeProperty("transform");c.style.removeProperty("transition");live.delete(c);return;}
    c.style.setProperty("transform","perspective(800px) rotateX("+s.x.toFixed(2)+"deg) rotateY("+s.y.toFixed(2)+"deg) scale("+(1+.025*s.k).toFixed(4)+")","important");
    if(Math.abs(s.tx-s.x)+Math.abs(s.ty-s.y)+Math.abs(s.tk-s.k)>.01)s.go=true;else s.go=false;
  });
  var more=false;live.forEach(function(s){if(s.go)more=true;});
  if(more)raf=requestAnimationFrame(frame);
}
function kick(){if(!raf)raf=requestAnimationFrame(frame);}
function leave(){var s=cur&&live.get(cur);if(s){s.tx=s.ty=s.tk=0;kick();}cur=null;}
document.addEventListener("pointermove",function(e){
  if(e.pointerType!=="mouse")return;
  var c=e.target.closest&&e.target.closest(SEL);
  if(c&&(c.offsetWidth>520||c.offsetHeight>520))c=null;
  if(c!==cur){leave();cur=c;}
  if(!c)return;
  var s=live.get(c);
  if(!s){s={x:0,y:0,k:0,box:c.getBoundingClientRect(),top:scrollY};live.set(c,s);c.style.setProperty("transition","none","important");}
  var b=s.box,px=Math.max(-.5,Math.min(.5,(e.clientX-b.left)/b.width-.5)),py=Math.max(-.5,Math.min(.5,(e.clientY-b.top+scrollY-s.top)/b.height-.5));
  s.tx=-py*8;s.ty=px*10;s.tk=1;kick();
},{passive:true});
document.documentElement.addEventListener("pointerleave",leave);
var seen=new WeakSet();
new MutationObserver(function(){
  var h=document.querySelector("[role=dialog]");
  if(h&&!seen.has(h)&&h.animate){seen.add(h);h.animate([{opacity:0,translate:"0 30px"},{opacity:1,translate:"0 0"}],{duration:350,easing:"cubic-bezier(.2,.8,.2,1)"});}
}).observe(document.body,{childList:true,subtree:true});
})();
