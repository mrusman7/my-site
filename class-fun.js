/* Funny lines: change every 9 seconds; cards re-shuffle every 45 seconds. */
(function(){
var L=("Namak itna daala ke samundar bhi sharma gaya 🌊|Oven se pehle khud garam ho jate hain 🔥|Recipe yaad nahi, lunch ka time pakka yaad hai 🍽️|Cake jala nahi, bas zyada tan ho gaya 😎|Taste karte karte aadha mixture ghayab 🕵️|Whisk aise chalate hain jaise gym ho 💪|Sir ne poocha measurement, jawab aaya: andaza! 🤷|Bartan dhone ke waqt achanak zaroori call 📞|Egg todte hain, chhilka bonus mein 🥚|Biscuit itne sakht ke deewar mein lag jayein 🧱|Piping bag se art nahi, naqsha banta hai 🗺️|Plating 1 ghanta, pakana 5 minute ⏱️|Sugar aur namak ki purani dushmani inhi se hai 🧂|Fridge kholte hain sirf soch bichar ke liye 🤔|Doosron ka dish chakhna inki specialty 🥄|Apron saaf hai kyunke kaam doosron ne kiya ✨|Dough gundhte hain ya us se kushti? 🤼|Oven ko ghoorne se cake jaldi nahi banta 👀|Recipe last page se parhte hain 📖|Photo pehle, tasting baad mein, safai kabhi nahi 📸|Chocolate chips ginti mein hamesha kam nikalte hain 🍫|Knife skills: sabzi kam, drama zyada 🔪|Timer lagaya, phir timer hi bhool gaye ⏰|Flour se khud ko bhi coat kar liya 👻|Mam ne kaha fold, inhon ne jung shuru kar di 🌀|Har ghalti ka naam: new recipe 🧪|Cream phentte phentte makhan bana diya 🧈|Spoon dhoondne mein aadhi class guzar gayi 🔍|Swiss roll ko Swiss break bana diya 🌯|Tasting ke liye hamesha volunteer 🙋|Kehte hain bas ho gaya, abhi shuru bhi nahi 😅|Donut ka hole bhi naap kar banate hain 🍩|Pyaz kaatte hue poori class rula di 🧅|Butter paper lagana yaad aaya cake ke baad 📄|Caramel banaya, pan ne wapas nahi kiya 🍯|Group work mein inka kaam: hosla dena 📣|Pizza gol banane nikle, naya country ban gaya 🌍|Bake time poocho to kehte hain: khushboo batayegi 👃|Sprinkles se har raaz chhupa lete hain 🎉|Measuring cup sirf sajawat ke liye 🥤|Garnish itni ke khana dhoondna pare 🌿|Kal se diet, aaj sirf cheesecake 🍰|Station pe itna phailao ke GPS chahiye 🧭|Sir aate hi sab se mehnati ban jate hain 😇|Lava cake se lava hi nikalna bhool gaye 🌋|Dusron ko tips dete hain, apna cake baitha hua 🫠|Yeast ko jagate jagate khud so gaye 😴|Har dish mein secret ingredient: ghabrahat 😬|Cookie size: ek bachcha, ek pehalwan 🍪|Bill aaye to chef, bartan aayein to guest 🧽|Chai break ke gold medalist ☕|Future MasterChef, filhaal master chakhne wale 🏆").split("|");
var w=[].slice.call(document.getElementById("st").children),q=[];
function next(){if(!q.length)q=L.slice().sort(function(){return Math.random()-.5;});return q.pop();}
function lines(){w.forEach(function(x){var c=x.querySelector(".card"),s=x.querySelector(".b>span:last-child");if(s&&!(c&&c.classList.contains("on")))s.textContent=next();});}
function mix(){if(document.querySelector("#st .on:not(.auto)")||document.getElementById("find").value)return;w.forEach(function(x){x.style.order=Math.floor(Math.random()*1000);});}
lines();mix();setInterval(lines,9000);setInterval(mix,45000);
})();
/* one card flips by itself at a time; waits 8 seconds after you touch a card */
(function(){var c=[].slice.call(document.querySelectorAll("#st .card")),q=[],hold=0,cur;
document.getElementById("st").addEventListener("click",function(e){var x=e.target.closest(".card");if(x){x.classList.remove("auto");hold=Date.now()+8000;}});
setInterval(function(){if(cur&&cur.classList.contains("auto"))cur.classList.remove("on","auto");cur=null;if(Date.now()<hold||document.hidden)return;
if(!q.length)q=c.slice().sort(function(){return Math.random()-.5;});var n=q.pop();if(n&&!n.classList.contains("on")&&!n.closest("[hidden]")){n.classList.add("on","auto");cur=n;}},3000);})();
/* shrink the back of each card until all text fits: no scroll bar */
(function(){var all=[].slice.call(document.querySelectorAll("#st .b"));
function fit(b){var k=[].slice.call(b.children),s=1;function set(){k.forEach(function(x,i){x.style.fontSize=(i?15*s:40*s)+"px";});}
set();while(b.scrollHeight>b.clientHeight&&s>.55){s-=.05;set();}}
function run(){all.forEach(fit);}
new MutationObserver(function(m){m.forEach(function(x){var b=x.target.closest&&x.target.closest(".b");if(b)fit(b);});}).observe(document.getElementById("st"),{childList:true,subtree:true});
window.addEventListener("resize",run);run();})();
