/* v46: remove notebook copies of institute recipes; Class tab at place 2-4. */
(function(){var R=window.RECIPES,cut=[53,56,63,65,67,69,72,73];
for(var i=R.length-1;i>=0;i--)if(cut.indexOf(R[i].id)>-1&&R[i].src==="new")R.splice(i,1);
var pos=1+Math.floor(Math.random()*3);
function move(){var c=document.querySelector(".nav .clink");if(!c)return;var n=c.parentNode;if(n.children[pos]!==c){n.removeChild(c);n.insertBefore(c,n.children[pos]||null);}}
document.addEventListener("DOMContentLoaded",function(){var t=document.getElementById("top");if(t)new MutationObserver(move).observe(t,{childList:true,subtree:true});move();});
})();
