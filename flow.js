/* v74: the coloured areas drift slowly between the original brand colours. */
(function(){
var css=document.createElement("style");
var G="linear-gradient(120deg,#6d28d9,#be185d,#1d4ed8,#0f766e,#6d28d9,#be185d)";
css.textContent=
"@keyframes rlflow{0%{background-position:0% 50%}100%{background-position:100% 50%}}"+
"body .inst-bar,body .seg button.on,body .nav button.on,body .hero-t .badge,body .hero .row .btn.big:not(.ghost):not(.alt),#app .hero-t .rod,#app .view>.hq>.btn.rk-open,body .badges .bdg:not(.off),body .tbox .go"+
"{background-image:"+G+"!important;background-size:400% 100%!important;color:#fff!important;border-color:transparent!important;animation:rlflow 24s ease-in-out infinite alternate!important}"+
"@media(prefers-reduced-motion:reduce){body .inst-bar,body .seg button.on,body .nav button.on,body .hero-t .badge,body .hero .row .btn.big,#app .hero-t .rod,#app .view>.hq>.btn.rk-open,body .badges .bdg:not(.off),body .tbox .go{animation:none!important}}";
document.head.appendChild(css);
})();
