/* v74: the coloured areas drift slowly between the original brand colours. */
(function(){
var css=document.createElement("style");
var G="linear-gradient(120deg,#6d28d9,#be185d,#1d4ed8,#0f766e,#6d28d9,#be185d)";
css.textContent=
"@keyframes rlflow{0%{background-position:0% 50%}100%{background-position:100% 50%}}"+
"body .inst-bar,body .seg button.on,body .nav button.on,body .hero-t .badge,body .hero .row .btn.big:not(.ghost):not(.alt),#app .hero-t .rod,#app .view>.hq>.btn.rk-open,body .badges .bdg:not(.off),body .tbox .go"+
"{background-image:"+G+"!important;background-size:400% 100%!important;color:#fff!important;border-color:transparent!important;animation:rlflow 24s ease-in-out infinite alternate!important}"+
"@media(prefers-reduced-motion:reduce){body .inst-bar,body .seg button.on,body .nav button.on,body .hero-t .badge,body .hero .row .btn.big,#app .hero-t .rod,#app .view>.hq>.btn.rk-open,body .badges .bdg:not(.off),body .tbox .go{animation:none!important}}";
css.textContent+=
/* the word "Lab", the up button and tool icons drift with the same colours */
"body h1 .grad{background-image:"+G+"!important;background-size:400% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;animation:rlflow 24s ease-in-out infinite alternate}"+
"#app .ctools button i{background-image:linear-gradient(120deg,rgba(109,40,217,.22),rgba(190,24,93,.22),rgba(29,78,216,.22),rgba(15,118,110,.22))!important;background-size:300% 100%!important;animation:rlflow 18s ease-in-out infinite alternate}"+
/* a thin moving line under each home heading */
"#app h2.sec::after,#app .ctools h3::after,#app .badges h3::after{content:'';display:block;width:56px;height:4px;margin-top:5px;border-radius:4px;background:"+G+";background-size:400% 100%;animation:rlflow 12s ease-in-out infinite alternate}"+
/* soft glow on the main actions, gentle lift on cards */
"body .hero-t .rod,#app .view>.hq>.btn.rk-open{box-shadow:0 10px 28px rgba(109,40,217,.32)!important}"+
"#app .view>.hq>.btn,#app .ctools button,#app .view .card{transition:transform .25s ease,box-shadow .25s ease}"+
"@media(hover:hover){#app .view>.hq>.btn:hover,#app .ctools button:hover,#app .view button.card:hover{transform:translateY(-4px);box-shadow:0 14px 30px rgba(109,40,217,.2)}}"+
"#app .view>.hq>.btn:active,#app .ctools button:active{transform:scale(.97)}"+
"@media(prefers-reduced-motion:reduce){body h1 .grad,#app .ctools button i,#app h2.sec::after,#app .ctools h3::after,#app .badges h3::after{animation:none!important}}";
document.head.appendChild(css);
})();
