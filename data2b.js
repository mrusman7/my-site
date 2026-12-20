/* 28 extra recipes (R073-R100): sauces, soups & starters, mains, grill & fast food. */
(function(){
var N=window.RECIPES;
function A(o){o.src="new";o.p="New";o.fix=[];N.push(o);}

/* ---------- SAUCES & BASICS ---------- */
A({id:73,n:"Vanilla Buttercream",g:"sau",e:"🧁",lv:1,ti:10,y:"frosts 12 cupcakes",o:"No bake · 10 min",
i:[["Butter","250 g (soft)"],["Icing sugar","400 g"],["Vanilla essence","2 tsp"],["Milk","2-3 tbsp"],["Salt","1 pinch"]],
m:["Beat butter 5 min until very pale.","Add icing sugar a little at a time on low speed.","Add vanilla, salt and milk. Whip 3 min until light and fluffy."],
tip:"Ratio: butter : icing sugar = 1 : 1.6.",k:"Adding all the sugar at once puffs a cloud of sugar over the kitchen.",
u:{m:["Butter 5 min phenten jab tak bohat halka na ho jaye.","Icing sugar thoda thoda karke kam speed par daalein.","Vanilla, namak aur doodh daalein. 3 min phenten jab tak halka aur fluffy na ho jaye."],t:"Ratio: butter : icing sugar = 1 : 1.6.",k:"Saari sugar ek saath daalne se poore kitchen mein sugar ud jati hai."}});

A({id:74,n:"Cream Cheese Frosting",g:"sau",e:"🧁",lv:1,ti:10,y:"frosts 12 cupcakes",o:"No bake · 10 min",
i:[["Butter","100 g (soft)"],["Icing sugar","300 g"],["Cream cheese","250 g (cold)"],["Vanilla essence","1 tsp"]],
m:["Beat butter + icing sugar until smooth.","Add vanilla. Add the cold cream cheese.","Mix just until combined. Chill 20 min before using."],
tip:"Cold cream cheese gives firm frosting that pipes well.",k:"Over-mixing makes it runny. Stop as soon as it is smooth.",
u:{m:["Butter aur icing sugar smooth hone tak phenten.","Vanilla daalein. Thanda cream cheese daalein.","Sirf mix hone tak milayein. Istemal se pehle 20 min thanda karein."],t:"Thanda cream cheese ghaada frosting deta hai jo achi tarah pipe hota hai.",k:"Zyada phentne se patla ho jata hai. Smooth hote hi ruk jayein."}});

A({id:75,n:"Caramel Sauce",g:"sau",e:"🍯",lv:2,ti:15,y:"about 1 cup",o:"Stove · 10-15 min",
i:[["Sugar","200 g"],["Water","50 ml"],["Butter","60 g"],["Cream","150 ml (warm)"],["Salt","1/2 tsp"],["Vanilla essence","1 tsp"]],
m:["Heat sugar + water on medium. Do not stir, only swirl, until deep amber.","Add butter, it will bubble.","Pour in warm cream slowly, stirring. Add salt + vanilla. Cool."],
tip:"Warm cream mixes in smoothly. Cold cream makes the caramel seize.",k:"Stirring early makes the sugar crystallise into lumps.",
u:{m:["Cheeni aur paani medium aanch par garam karein. Hilayein nahi, sirf pan ghumayein jab tak gehra sunehra na ho jaye.","Butter daalein, bubbles aayenge.","Garam cream ahista ahista hilate hue daalein. Namak aur vanilla daalein. Thanda karein."],t:"Garam cream asaani se mil jati hai. Thandi cream se caramel jam jata hai.",k:"Jaldi hilane se cheeni ke daane ban jate hain."}});

A({id:76,n:"Bechamel (White Sauce)",g:"sau",e:"🥣",lv:1,ti:15,y:"about 500 ml",o:"Stove · 5-8 min simmer",
i:[["Butter","50 g"],["Flour","50 g"],["Milk","500 ml (warm)"],["Salt","1/2 tsp"],["White pepper","1 pinch"],["Nutmeg","1 pinch"]],
m:["Melt butter, stir in flour. Cook 1-2 min without browning (this is the roux).","Add warm milk a little at a time, whisking out lumps.","Simmer 5-8 min until it coats a spoon. Season."],
tip:"Roux ratio: butter 1 : flour 1 : milk 10. Thicker sauce needs more roux.",k:"Adding cold milk all at once makes lumps.",
u:{m:["Butter pighlayein, flour daal kar hilayein. 1-2 min bina bhoora kiye pakayein (ye roux hai).","Garam doodh thoda thoda daalein, phent kar gaanthein khatam karein.","5-8 min ubalein jab tak chamach par chipak na jaye. Masala daalein."],t:"Roux ratio: butter 1 : flour 1 : doodh 10. Ghaada sauce chahiye to roux zyada lein.",k:"Thanda doodh ek saath daalne se gaanthein ban jati hain."}});

A({id:77,n:"Marinara (Pasta Sauce)",g:"sau",e:"🍅",lv:1,ti:35,y:"4 servings",o:"Stove · 20-25 min",
i:[["Tomatoes","1 kg (ripe)"],["Olive oil","3 tbsp"],["Onion","1 small"],["Garlic","4 cloves"],["Tomato paste","1 tbsp"],["Sugar","1 tsp"],["Salt","1 tsp"],["Black pepper","1/2 tsp"],["Oregano","1 tsp"],["Basil","1 tsp"]],
m:["Score the tomatoes, dip in boiling water 1 min, peel and blend.","Saute onion + garlic in oil 2-3 min.","Add tomato paste, puree, sugar, salt, pepper. Simmer 20-25 min.","Add herbs in the last 5 min."],
tip:"A pinch of sugar balances the acidity of tomatoes.",k:"Burning the garlic makes the whole sauce bitter.",
u:{m:["Tamatar par cut lagayein, 1 min ubalte paani mein dalein, chhilka utaar kar blend karein.","Pyaaz aur garlic tel mein 2-3 min saute karein.","Tomato paste, puree, cheeni, namak aur mirch daalein. 20-25 min dheemi aanch par pakayein.","Aakhri 5 min mein herbs daalein."],t:"Chutki bhar cheeni tamatar ki khatass santulit karti hai.",k:"Garlic jal jaye to saara sauce kadwa ho jata hai."}});

A({id:78,n:"BBQ Sauce",g:"sau",e:"🍖",lv:1,ti:25,y:"about 1 cup",o:"Stove · 10-15 min",
i:[["Ketchup","1 cup (250 g)"],["Brown sugar","3 tbsp"],["Vinegar","2 tbsp"],["Worcestershire sauce","1 tbsp"],["Mustard","1 tsp"],["Paprika","1 tsp"],["Garlic powder","1/2 tsp"],["Black pepper","1/2 tsp"],["Water","3 tbsp"]],
m:["Mix everything in a pan.","Simmer on low 10-15 min, stirring, until glossy and thick.","Cool. It thickens more as it cools."],
tip:"Keeps 2 weeks in the fridge in a clean jar.",k:"High heat makes sugary sauces splatter and burn.",
u:{m:["Sab kuch pan mein mix karein.","Dheemi aanch par 10-15 min hilate hue pakayein jab tak chamakdar aur ghaada na ho jaye.","Thanda karein. Thanda hone par aur ghaada hota hai."],t:"Saaf jar mein fridge mein 2 hafte chalta hai.",k:"Tez aanch par meethe sauce uchalte aur jal jate hain."}});

A({id:79,n:"Garlic Mayo",g:"sau",e:"🥄",lv:1,ti:20,y:"about 1 cup",o:"No cooking · rest 15 min",
i:[["Mayo","200 g"],["Garlic paste","1 tbsp"],["Lemon juice","1 tbsp"],["Black pepper","1/2 tsp"],["Parsley","1 tbsp (chopped)"],["Salt","1 pinch"]],
m:["Mix everything in a bowl.","Rest 15 min so the garlic flavour spreads.","Serve with wedges, nuggets or wraps."],
tip:"Resting makes the garlic flavour smoother and less sharp.",k:"Too much raw garlic overpowers the sauce. Start with 1 tbsp.",
u:{m:["Sab kuch bowl mein mix karein.","15 min rest dein taake garlic ka zaiqa phail jaye.","Wedges, nuggets ya wraps ke saath serve karein."],t:"Rest karne se garlic ka zaiqa naram ho jata hai.",k:"Kacha garlic zyada ho to sauce par haavi ho jata hai. 1 tbsp se shuru karein."}});

A({id:80,n:"Mushroom Sauce",g:"sau",e:"🍄",lv:2,ti:25,y:"4 servings",o:"Stove · 10-12 min",
i:[["Mushrooms","200 g (sliced)"],["Butter","2 tbsp"],["Garlic","2 cloves"],["Flour","1 tbsp"],["Chicken stock","100 ml"],["Cream","150 ml"],["Worcestershire sauce","1 tsp"],["Black pepper","1/2 tsp"],["Salt","to taste"]],
m:["Saute mushrooms in butter on high heat until browned.","Add garlic 30 seconds, then flour, stir 1 min.","Add stock, cream, Worcestershire, pepper. Simmer 5 min until thick."],
tip:"Do not crowd the pan. Mushrooms must brown, not steam.",k:"Salting early draws out water and the mushrooms go soggy.",
u:{m:["Mushrooms ko butter mein tez aanch par bhoora hone tak saute karein.","Garlic 30 second, phir flour daalein, 1 min hilayein.","Stock, cream, Worcestershire aur mirch daalein. 5 min ubalein jab tak ghaada na ho jaye."],t:"Pan mein bheer na karein. Mushrooms bhoone chahiye, bhaap mein nahi pakne chahiye.",k:"Pehle namak daalne se paani nikalta hai aur mushrooms gal jate hain."}});

/* ---------- SOUPS, SALADS & STARTERS ---------- */
A({id:81,n:"Cream of Chicken Soup",g:"sta",e:"🍲",lv:2,ti:40,y:"4 bowls",o:"Stove · 15 min",
i:[["Chicken","200 g (boiled, shredded)"],["Chicken stock","800 ml"],["Butter","2 tbsp"],["Flour","2 tbsp"],["Milk","250 ml"],["Cream","50 ml"],["Onion","1/2 (chopped)"],["White pepper","1/2 tsp"],["Salt","to taste"]],
m:["Saute onion in butter 2 min. Stir in flour 1 min.","Add stock slowly, whisking, then milk. Simmer 10 min.","Add chicken, season. Stir in cream last and heat gently."],
tip:"Add the cream at the end. Boiling cream can split.",k:"Adding stock all at once makes lumps in the roux.",
u:{m:["Pyaaz butter mein 2 min saute karein. Flour daal kar 1 min hilayein.","Stock ahista daalein, phentte hue, phir doodh. 10 min ubalein.","Chicken daalein, masala theek karein. Cream aakhir mein daal kar halka sa garam karein."],t:"Cream aakhir mein daalein. Ubalne se phat sakti hai.",k:"Stock ek saath daalne se roux mein gaanthein ban jati hain."}});

A({id:82,n:"Hot and Sour Soup",g:"sta",e:"🥣",lv:2,ti:30,y:"4 bowls",o:"Stove · 15 min",
i:[["Chicken stock","1 L"],["Chicken","150 g (shredded)"],["Carrots","1 small (julienne)"],["Cabbage","1/2 cup (shredded)"],["Mushrooms","50 g"],["Soya sauce","1.5 tbsp"],["Vinegar","2 tbsp"],["Chilli sauce","1 tbsp"],["White pepper","1 tsp"],["Corn flour","2 tbsp (in 1/4 cup water)"],["Egg","1 (beaten)"],["Salt","to taste"]],
m:["Boil the stock, add vegetables, chicken, soya sauce, chilli sauce. Cook 5 min.","Stir the corn flour slurry in, simmer until it thickens.","Pour the beaten egg in a thin stream while stirring gently.","Turn off the heat, add vinegar + white pepper. Serve hot."],
tip:"Add vinegar and white pepper at the end. Cooking them loses the sharp 'sour' hit.",k:"Egg added into boiling soup too fast makes clumps. Pour in a thin thread.",
u:{m:["Stock ubalein, vegetables, chicken, soya sauce aur chilli sauce daalein. 5 min pakayein.","Corn flour slurry daalein, ghaada hone tak ubalein.","Phenta hua anda patli dhaar mein hilate hue daalein.","Aanch band karein, sirka aur safed mirch daalein. Garam serve karein."],t:"Sirka aur safed mirch aakhir mein daalein. Pakane se khatti tez dhaar khatam ho jati hai.",k:"Ubalte soup mein anda jaldi daalne se gaanthein ban jati hain. Patli dhaar mein daalein."}});

A({id:83,n:"Chicken Corn Soup",g:"sta",e:"🌽",lv:1,ti:30,y:"4 bowls",o:"Stove · 15 min",
i:[["Chicken stock","1 L"],["Chicken","150 g (boiled, shredded)"],["Sweet corn","1 cup"],["Ginger","1 tsp (grated)"],["Soya sauce","1 tbsp"],["White pepper","1 tsp"],["Corn flour","2 tbsp (in 1/4 cup water)"],["Egg","1 (beaten)"],["Salt","to taste"]],
m:["Blend half the corn with a little stock. Boil stock + ginger + blended and whole corn 5 min.","Add chicken, soya sauce, white pepper, salt.","Stir in the corn flour slurry until slightly thick.","Pour in the egg in a thin stream. Serve hot."],
tip:"Blending half the corn makes it creamy without any cream.",k:"Too much corn flour makes the soup gluey. Add a little at a time.",
u:{m:["Aadhi corn ko thode stock ke saath blend karein. Stock, adrak, blend ki hui aur poori corn 5 min ubalein.","Chicken, soya sauce, safed mirch aur namak daalein.","Corn flour slurry daal kar halka ghaada hone tak hilayein.","Anda patli dhaar mein daalein. Garam serve karein."],t:"Aadhi corn blend karne se cream ke bina soup malaidaar banta hai.",k:"Zyada corn flour se soup chipchipa ho jata hai. Thoda thoda daalein."}});

A({id:84,n:"Mushroom Soup",g:"sta",e:"🍄",lv:2,ti:35,y:"4 bowls",o:"Stove · 20 min",
i:[["Mushrooms","300 g"],["Butter","2 tbsp"],["Onion","1 small"],["Garlic","2 cloves"],["Flour","2 tbsp"],["Chicken stock","500 ml"],["Milk","250 ml"],["Cream","100 ml"],["Thyme","1/2 tsp"],["Salt","to taste"],["Black pepper","1/2 tsp"]],
m:["Saute mushrooms in butter until browned. Remove a few for garnish.","Saute onion + garlic, stir in flour 1 min.","Add stock, milk, thyme. Simmer 15 min. Blend half the soup.","Add cream, season. Garnish with the browned mushrooms."],
tip:"Browning the mushrooms first gives a deep, meaty flavour.",k:"Blending the whole soup removes all texture. Blend only half.",
u:{m:["Mushrooms ko butter mein bhoora hone tak saute karein. Sajawat ke liye kuch alag rakhein.","Pyaaz aur garlic saute karein, flour daal kar 1 min hilayein.","Stock, doodh aur thyme daalein. 15 min ubalein. Aadha soup blend karein.","Cream daalein, masala theek karein. Bhoone mushrooms se garnish karein."],t:"Pehle mushrooms ko bhoone se gehra, gosht jaisa zaiqa aata hai.",k:"Poora soup blend karne se texture khatam ho jata hai. Sirf aadha blend karein."}});

A({id:85,n:"Chicken Nuggets",g:"sta",e:"🍗",lv:2,ti:45,y:"about 20 nuggets",o:"Fry 175°C · 3-4 min",
i:[["#","Nugget mix"],["Chicken mince","500 g"],["Egg","1"],["Bread crumbs","3 tbsp"],["Garlic powder","1 tsp"],["Paprika","1 tsp"],["Salt","1 tsp"],["Black pepper","1/2 tsp"],["#","Coating"],["Flour","1/2 cup"],["Eggs","2 (beaten)"],["Bread crumbs","1.5 cups"],["Oil","for frying"]],
m:["Mix the nugget mix well. Shape into 25 g nuggets.","Freeze 30 min so they hold their shape.","Coat in flour, then egg, then bread crumbs.","Fry at 175°C 3-4 min until golden, or bake 200°C 15-18 min."],
tip:"Coat order: flour, egg, crumbs. Flour first makes the egg stick.",k:"Frying cold-from-the-freezer in too-cool oil makes soggy nuggets. Keep oil at 175°C.",
u:{m:["Nugget mix achi tarah mix karein. 25 g ke nuggets banayein.","30 min freeze karein taake shape bana rahe.","Pehle flour, phir anda, phir bread crumbs mein coat karein.","175°C par 3-4 min sunehra hone tak fry karein, ya 200°C par 15-18 min bake karein."],t:"Coating ki tarteeb: flour, anda, crumbs. Pehle flour se anda achi tarah chipakta hai.",k:"Kam garam tel mein fry karne se nuggets bheeg jate hain. Tel 175°C par rakhein."}});

A({id:86,n:"Potato Wedges",g:"sta",e:"🥔",lv:1,ti:40,y:"4 servings",o:"220°C · 30-35 min",
i:[["Potatoes","800 g"],["Oil","3 tbsp"],["Paprika","1 tsp"],["Garlic powder","1 tsp"],["Oregano","1 tsp"],["Salt","1 tsp"],["Black pepper","1/2 tsp"]],
m:["Cut potatoes into thick wedges. Soak in water 20 min, drain and pat dry.","Toss with oil and all the spices.","Spread on a tray in one layer. Bake, flipping once halfway, until crisp and golden."],
tip:"Soaking removes starch and gives crisper wedges.",k:"Crowded wedges steam and turn soft. Use one layer.",
u:{m:["Aloo ko moti wedges mein kaatein. 20 min paani mein bhigoyein, nichod kar khushk karein.","Tel aur saare masalon ke saath toss karein.","Tray par ek tah mein phailayein. Beech mein ek dafa palat kar kurkuray aur sunehre hone tak bake karein."],t:"Bhigone se starch nikal jata hai aur wedges kurkuray banti hain.",k:"Bheer mein wedges bhaap mein pakti hain aur naram rehti hain. Ek tah rakhein."}});

/* ---------- MAINS ---------- */
A({id:87,n:"Fettuccine Alfredo",g:"mai",e:"🍝",lv:2,ti:25,y:"3 servings",o:"Stove · 10 min sauce",
i:[["Fettuccine","250 g"],["Butter","50 g"],["Garlic","2 cloves"],["Cream","250 ml"],["Parmesan cheese","80 g (grated)"],["Salt","to taste"],["Black pepper","1/2 tsp"],["Nutmeg","1 pinch"],["Chicken","200 g (optional, cooked)"]],
m:["Boil pasta in salted water until al dente. Save 1/2 cup pasta water. Drain.","Melt butter, saute garlic 30 seconds. Add cream, simmer 3 min.","Stir in parmesan, pepper, nutmeg until smooth.","Toss the pasta in the sauce, loosen with pasta water. Add chicken if using."],
tip:"The starchy pasta water makes the sauce silky and helps it cling.",k:"Boiling the sauce hard after adding cheese makes it grainy.",
u:{m:["Pasta ko namak wale paani mein al dente ubalein. 1/2 cup pasta ka paani bacha lein. Chhan lein.","Butter pighlayein, garlic 30 second saute karein. Cream daal kar 3 min ubalein.","Parmesan, mirch aur nutmeg daal kar smooth hone tak hilayein.","Pasta sauce mein toss karein, pasta ke paani se patla karein. Chicken ho to daalein."],t:"Pasta ka starchy paani sauce ko resham jaisa banata hai aur pasta par chipakata hai.",k:"Cheese daalne ke baad tez ubalne se sauce daaney daar ho jata hai."}});

A({id:88,n:"Spaghetti Bolognese",g:"mai",e:"🍝",lv:3,ti:70,y:"4 servings",o:"Stove · 40 min simmer",
i:[["Spaghetti","300 g"],["Beef mince","400 g"],["Oil","2 tbsp"],["Onion","1 (chopped)"],["Carrots","1 (grated)"],["Garlic","3 cloves"],["Tomato paste","2 tbsp"],["Tomatoes","400 g (canned)"],["Beef stock","150 ml"],["Oregano","1 tsp"],["Sugar","1/2 tsp"],["Salt","to taste"],["Black pepper","1/2 tsp"]],
m:["Saute onion + carrot in oil 5 min. Add garlic.","Add mince, brown well, breaking it up.","Add tomato paste, tomatoes, stock, oregano, sugar, salt, pepper. Simmer 40 min on low.","Boil spaghetti al dente. Serve the sauce on top."],
tip:"Slow simmering is the secret. Longer cooking means a deeper sauce.",k:"Not browning the mince gives a grey, flat-tasting sauce.",
u:{m:["Pyaaz aur gajar tel mein 5 min saute karein. Garlic daalein.","Keema daal kar achi tarah bhoonein, tukde tod te hue.","Tomato paste, tamatar, stock, oregano, cheeni, namak aur mirch daalein. Dheemi aanch par 40 min pakayein.","Spaghetti al dente ubalein. Upar sauce daal kar serve karein."],t:"Dheemi aanch par der tak pakana hi raaz hai. Jitna der, utna gehra zaiqa.",k:"Keema bhoone bina sauce phika aur bhoora lagta hai."}});

A({id:89,n:"Baked Mac and Cheese",g:"mai",e:"🧀",lv:2,ti:45,y:"4 servings",o:"200°C · 15-20 min",
i:[["Macaroni","250 g"],["Butter","40 g"],["Flour","40 g"],["Milk","500 ml (warm)"],["Cheddar cheese","200 g (grated)"],["Mozzarella cheese","50 g"],["Mustard","1/2 tsp"],["Salt","to taste"],["Black pepper","1/2 tsp"],["Bread crumbs","3 tbsp"]],
m:["Boil macaroni 2 min less than the packet says. Drain.","Make a roux with butter + flour, add warm milk, whisk until thick.","Off the heat, stir in cheddar, mustard, salt, pepper. Mix in the macaroni.","Pour in a dish, top with mozzarella + crumbs. Bake until golden and bubbling."],
tip:"Undercooked pasta finishes in the oven and does not turn mushy.",k:"Adding the cheese on the heat makes the sauce stringy and oily.",
u:{m:["Macaroni ko packet se 2 min kam ubalein. Chhan lein.","Butter aur flour se roux banayein, garam doodh daal kar ghaada hone tak phenten.","Aanch se utaar kar cheddar, mustard, namak aur mirch milayein. Macaroni mila lein.","Dish mein daalein, upar mozzarella aur crumbs. Sunehra aur bubble aane tak bake karein."],t:"Kam pakki pasta oven mein poori pakti hai aur gal nahi jati.",k:"Aanch par cheese daalne se sauce taar taar aur chikna ho jata hai."}});

A({id:90,n:"Egg Fried Rice",g:"mai",e:"🍚",lv:1,ti:20,y:"3 servings",o:"High flame · 6-8 min",
i:[["Basmati rice","3 cups (cooked, cold)"],["Eggs","3"],["Oil","3 tbsp"],["Spring onion","3"],["Garlic","2 cloves"],["Carrots","1/2 cup (diced)"],["Peas","1/2 cup"],["Soya sauce","2 tbsp"],["White pepper","1/2 tsp"],["Salt","to taste"]],
m:["Heat oil on high. Scramble the eggs, set aside.","Saute garlic, carrots, peas 2 min.","Add the cold rice, stir-fry 3 min. Add soya sauce, pepper, salt.","Return the egg, add spring onion, toss and serve."],
tip:"Day-old cold rice fries separately. Fresh warm rice turns mushy.",k:"A low flame steams the rice instead of frying. Keep it high.",
u:{m:["Tel tez aanch par garam karein. Anday scramble karke alag rakhein.","Garlic, gajar aur matar 2 min saute karein.","Thanda chawal daal kar 3 min stir-fry karein. Soya sauce, mirch aur namak daalein.","Anda wapas daalein, spring onion mila kar serve karein."],t:"Kal ka thanda chawal alag alag fry hota hai. Taaza garam chawal gal jata hai.",k:"Kam aanch par chawal fry nahi hota, bhaap mein pakta hai. Tez aanch rakhein."}});

A({id:91,n:"Chicken Chowmein",g:"mai",e:"🍜",lv:2,ti:30,y:"3 servings",o:"High flame · 8-10 min",
i:[["Noodles","250 g"],["Chicken","200 g (thin strips)"],["Oil","3 tbsp"],["Garlic","2 tsp (chopped)"],["Cabbage","1 cup (shredded)"],["Carrots","1/2 cup (julienne)"],["Capsicum","1/2 cup"],["Spring onion","2"],["Soya sauce","2 tbsp"],["Vinegar","1 tbsp"],["Chilli sauce","1 tbsp"],["Black pepper","1/2 tsp"],["Salt","to taste"]],
m:["Boil noodles 80% done, rinse in cold water, toss with 1 tsp oil.","Stir-fry chicken in hot oil until cooked. Set aside.","Fry garlic, then the vegetables 2 min on high.","Add noodles, chicken, sauces, pepper, salt. Toss 2 min and serve."],
tip:"Do not fully cook the noodles first. They finish in the wok.",k:"A crowded wok steams the vegetables. Cook in small batches.",
u:{m:["Noodles 80% ubalein, thande paani se dho lein, 1 tsp tel mein toss karein.","Chicken ko garam tel mein pakne tak stir-fry karein. Alag rakhein.","Garlic aur phir vegetables 2 min tez aanch par fry karein.","Noodles, chicken, sauces, mirch aur namak daalein. 2 min toss karke serve karein."],t:"Noodles pehle poore na pakayein. Kadhai mein poore hote hain.",k:"Bheer wali kadhai vegetables ko bhaap mein pakati hai. Chhote batches mein banayein."}});

A({id:92,n:"Chicken Biryani",g:"mai",e:"🍛",lv:5,ti:120,y:"6 servings",o:"Dum low flame · 20 min",
i:[["#","Chicken masala"],["Chicken","1 kg"],["Yogurt","250 g"],["Onion","3 large (fried golden)"],["Tomatoes","3"],["Ginger-garlic paste","2 tbsp"],["Red chilli powder","2 tsp"],["Garam masala","1 tbsp"],["Salt","2 tsp"],["Green chillies","4"],["Mint","1/2 cup"],["Coriander","1/2 cup"],["Lemon juice","3 tbsp"],["Oil","3/4 cup"],["#","Rice"],["Basmati rice","500 g (soaked 30 min)"],["Bay leaf","2"],["Cardamom","4"],["Cloves","4"],["Cinnamon","1 stick"],["Salt","2 tbsp (for rice water)"]],
m:["Fry the onions golden, crush half. Marinate chicken with yogurt, ginger-garlic, spices, half the onions, herbs.","Cook the chicken masala with tomatoes until the oil separates.","Boil rice with whole spices + salt until 70% cooked. Drain.","Layer rice over the chicken, add remaining onions, herbs, lemon. Seal the lid.","Cook on dum (low heat) 20 min. Rest 5 min, mix gently."],
tip:"Rice should be 70% cooked before layering. It finishes in the steam.",k:"A loose lid lets the steam escape and leaves the rice hard.",
u:{m:["Pyaaz sunehri fry karein, aadhi kuchal lein. Chicken ko dahi, ginger-garlic, masalon, aadhi pyaaz aur herbs ke saath marinate karein.","Chicken masala tamatar ke saath pakayein jab tak tel alag na ho jaye.","Chawal ko whole spices aur namak ke saath 70% ubalein. Chhan lein.","Chawal chicken par layer karein, baaqi pyaaz, herbs aur lemon daalein. Dhakkan band karein.","Dum (dheemi aanch) par 20 min pakayein. 5 min rest, ahista mix karein."],t:"Chawal layer karne se pehle 70% pake hon. Baaqi bhaap mein pakte hain.",k:"Dhakkan dheeli ho to bhaap nikal jati hai aur chawal kacha reh jata hai."}});

A({id:93,n:"Butter Chicken",g:"mai",e:"🍗",lv:3,ti:70,y:"4 servings",o:"Stove · 25-30 min",
i:[["#","Marinade"],["Chicken","600 g (boneless)"],["Yogurt","100 g"],["Lemon juice","1 tbsp"],["Ginger-garlic paste","1 tbsp"],["Red chilli powder","1 tsp"],["Garam masala","1/2 tsp"],["Salt","to taste"],["#","Sauce"],["Butter","3 tbsp"],["Onion","1 (chopped)"],["Tomatoes","4 (blended)"],["Cream","150 ml"],["Kasuri methi","1 tsp"],["Garam masala","1 tsp"],["Red chilli powder","1 tsp"],["Sugar","1 tsp"]],
m:["Marinate chicken in the marinade 1 hour. Grill or pan-sear until charred in places.","Melt butter, cook onion soft. Add tomato puree + spices, cook 15 min until thick and oil shows.","Add the chicken + a little water, simmer 8 min.","Stir in cream, kasuri methi, sugar. Simmer 2 min."],
tip:"Rub kasuri methi between your palms before adding for more aroma.",k:"Boiling after adding cream can split it. Keep to a gentle simmer.",
u:{m:["Chicken ko marinade mein 1 ghanta rakhein. Grill ya pan mein kahin kahin jalne tak sear karein.","Butter pighlayein, pyaaz naram pakayein. Tamatar puree aur masale daal kar 15 min ghaada hone tak pakayein.","Chicken aur thoda paani daalein, 8 min ubalein.","Cream, kasuri methi aur cheeni daalein. 2 min dheemi aanch par ubalein."],t:"Kasuri methi ko hatheli par masal kar daalein, khushboo behtar hoti hai.",k:"Cream daalne ke baad ubalne se phat sakti hai. Halka sa simmer rakhein."}});

A({id:94,n:"Chicken Pulao",g:"mai",e:"🍚",lv:3,ti:60,y:"4 servings",o:"Stove · 25 min",
i:[["Basmati rice","400 g (soaked 30 min)"],["Chicken","600 g"],["Onion","2 (sliced)"],["Oil","1/2 cup"],["Ginger-garlic paste","1 tbsp"],["Yogurt","100 g"],["Cumin","1 tsp"],["Cardamom","3"],["Cloves","4"],["Cinnamon","1 stick"],["Bay leaf","1"],["Black pepper","6 peppercorns"],["Salt","2 tsp"],["Chicken stock","700 ml (yakhni)"]],
m:["Boil the chicken with a few whole spices and water to make the yakhni (stock). Strain.","Fry onions golden in oil. Add whole spices, ginger-garlic, chicken, yogurt, salt. Fry 5 min.","Add the drained rice and 700 ml hot yakhni. Boil on high until the water is level with the rice.","Cover, cook on lowest heat 10 min (dum). Rest 5 min and fluff."],
tip:"Rice : stock about 1 : 1.75. Let it dry up fully before the dum.",k:"Stirring the rice after adding water breaks the grains.",
u:{m:["Chicken ko kuch whole masalon aur paani ke saath ubal kar yakhni banayein. Chhan lein.","Pyaaz tel mein sunehri fry karein. Whole masale, ginger-garlic, chicken, dahi aur namak daal kar 5 min bhoonein.","Bheega hua chawal aur 700 ml garam yakhni daalein. Tez aanch par ubalein jab tak paani chawal ke barabar na rahe.","Dhak kar sab se halki aanch par 10 min dum dein. 5 min rest, phir halka sa mila lein."],t:"Chawal : yakhni takreeban 1 : 1.75. Dum se pehle paani poora sookhne dein.",k:"Paani daalne ke baad chawal hilane se daane toot jate hain."}});

/* ---------- GRILL & FAST FOOD ---------- */
A({id:95,n:"Zinger Burger",g:"gri",e:"🍔",lv:3,ti:60,y:"4 burgers",o:"Fry 175°C · 5-6 min",
i:[["#","Chicken"],["Chicken","4 breast fillets (flattened)"],["Yogurt","100 g"],["Salt","1 tsp"],["Red chilli powder","1 tsp"],["Garlic powder","1 tsp"],["Paprika","1 tsp"],["Vinegar","1 tbsp"],["#","Coating"],["Flour","1 cup"],["Corn flour","1/4 cup"],["Baking powder","1/2 tsp"],["Red chilli powder","1 tsp"],["#","Burger"],["Burger buns","4"],["Mayo","4 tbsp"],["Lettuce","4 leaves"],["Cheese slices","4"]],
m:["Marinate the fillets in yogurt, spices, vinegar for 1-4 hours.","Mix the coating. Dredge each fillet, dip in cold water, dredge again.","Fry at 175°C 5-6 min until deep golden and cooked inside (74°C).","Toast the buns. Spread mayo, add lettuce, chicken, cheese."],
tip:"Double dredging (dry, wet, dry) makes the extra-crunchy crust.",k:"Fry in oil that is too hot and the coating burns before the chicken cooks.",
u:{m:["Fillets ko dahi, masalon aur sirke mein 1-4 ghante marinate karein.","Coating mix karein. Har fillet ko coat karein, thande paani mein dip karein, dobara coat karein.","175°C par 5-6 min gehra sunehra aur andar se pakka (74°C) hone tak fry karein.","Buns toast karein. Mayo lagayein, lettuce, chicken aur cheese rakhein."],t:"Do dafa coat karne (dry, wet, dry) se zyada kurkuri parat banti hai.",k:"Bohat garam tel mein coating jal jati hai aur chicken andar se kacha reh jata hai."}});

A({id:96,n:"Chicken Shawarma",g:"gri",e:"🌯",lv:3,ti:60,y:"4 wraps",o:"Hot pan · 5-6 min",
i:[["#","Chicken"],["Chicken","500 g (thin strips)"],["Yogurt","3 tbsp"],["Lemon juice","2 tbsp"],["Vinegar","1 tbsp"],["Garlic paste","1 tbsp"],["Cumin","1 tsp"],["Paprika","1 tsp"],["Coriander powder","1 tsp"],["Black pepper","1/2 tsp"],["Haldi","1/4 tsp"],["Oil","2 tbsp"],["Salt","to taste"],["#","Garlic sauce + wrap"],["Mayo","4 tbsp"],["Yogurt","2 tbsp"],["Garlic paste","1 tbsp"],["Shawarma bread","4"],["Cucumber","pickled slices"],["Potatoes","fries, a handful"]],
m:["Mix the chicken with all marinade ingredients. Marinate 4 hours or overnight.","Mix the garlic sauce: mayo, yogurt, garlic, a squeeze of lemon.","Sear the chicken on a very hot pan 5-6 min until browned at the edges. Rest 3 min.","Spread sauce on the bread, add chicken, pickles, fries. Roll tightly and toast."],
tip:"Thin strips + a very hot pan gives the shawarma char without drying out.",k:"A crowded pan steams the meat. Cook in batches.",
u:{m:["Chicken ko marinade ki saari cheezon ke saath mix karein. 4 ghante ya raat bhar rakhein.","Garlic sauce banayein: mayo, dahi, garlic aur thoda lemon.","Chicken ko bohat garam pan par 5-6 min kinaron se bhoora hone tak sear karein. 3 min rest.","Bread par sauce lagayein, chicken, pickles aur fries rakhein. Kas kar roll karein aur toast karein."],t:"Patli patiyan aur bohat garam pan se shawarma jalay bina chaar hota hai.",k:"Bheer wali pan gosht ko bhaap mein pakati hai. Batches mein pakayein."}});

A({id:97,n:"Crispy Fried Chicken",g:"gri",e:"🍗",lv:3,ti:90,y:"8 pieces",o:"Fry 170°C · 12-15 min",
i:[["#","Brine"],["Chicken","1 kg (8 pieces)"],["Yogurt","200 g"],["Milk","100 ml"],["Lemon juice","1 tbsp"],["#","Seasoned flour"],["Flour","2 cups"],["Corn flour","1/2 cup"],["Baking powder","1 tsp"],["Salt","1.5 tsp"],["Black pepper","1 tsp"],["Paprika","2 tsp"],["Garlic powder","1 tsp"],["Red chilli powder","1 tsp"],["Oil","for deep frying"]],
m:["Mix yogurt + milk + lemon. Soak the chicken 4 hours in the fridge.","Mix the seasoned flour. Lift the chicken out, shake off excess, coat well. Press the flour on.","Rest the coated chicken 10 min so the coating sticks.","Fry at 170°C 12-15 min, turning, until golden and 74°C inside. Drain on a rack."],
tip:"Resting after coating makes the crust cling instead of falling off.",k:"Draining on paper makes the bottom soggy. Use a wire rack.",
u:{m:["Dahi, doodh aur lemon mix karein. Chicken ko fridge mein 4 ghante bhigoyein.","Seasoned flour mix karein. Chicken nikaal kar fazool nichod kar achi tarah coat karein. Flour ko dabayein.","Coat kiya hua chicken 10 min rest dein taake parat chipak jaye.","170°C par 12-15 min palat kar sunehra aur andar se 74°C hone tak fry karein. Rack par nikalein."],t:"Coat ke baad rest karne se parat chipki rehti hai, girti nahi.",k:"Kaghaz par nikalne se neeche se naram ho jata hai. Wire rack istemal karein."}});

A({id:98,n:"Chicken Tikka",g:"gri",e:"🍢",lv:3,ti:300,y:"4 servings (4 h marinade)",o:"220°C · 15-18 min",
i:[["Chicken","600 g (boneless cubes)"],["Yogurt","150 g (thick)"],["Lemon juice","2 tbsp"],["Ginger-garlic paste","1.5 tbsp"],["Red chilli powder","2 tsp"],["Cumin","1 tsp"],["Coriander powder","1 tsp"],["Garam masala","1 tsp"],["Haldi","1/2 tsp"],["Kasuri methi","1 tsp"],["Oil","3 tbsp"],["Salt","to taste"]],
m:["Mix everything except the chicken. Add the chicken, coat well.","Marinate 4-6 hours in the fridge.","Thread onto skewers. Grill or bake at 220°C, turning, until charred at the edges.","Brush with oil in the last 5 min. Serve with mint chutney and lemon."],
tip:"Use thick yogurt. Watery yogurt runs off and gives pale tikka.",k:"Skipping the marinade time gives bland, dry chicken.",
u:{m:["Chicken ke ilawa sab kuch mix karein. Chicken daal kar achi tarah lagayein.","Fridge mein 4-6 ghante marinate karein.","Seekhon mein pirol dein. 220°C par palat palat kar kinaron se jalne tak grill ya bake karein.","Aakhri 5 min tel lagayein. Pudina chutney aur lemon ke saath serve karein."],t:"Ghaada dahi lein. Patla dahi beh jata hai aur tikka feeka rehta hai.",k:"Marinate ka waqt chhorne se chicken phika aur sookha hota hai."}});

A({id:99,n:"Loaded Fries",g:"gri",e:"🍟",lv:1,ti:35,y:"3 servings",o:"Fry 175°C · 5-6 min",
i:[["#","Fries"],["Potatoes","600 g (or frozen fries)"],["Oil","for frying"],["Salt","to taste"],["#","Cheese sauce"],["Butter","1 tbsp"],["Flour","1 tbsp"],["Milk","150 ml"],["Cheddar cheese","100 g (grated)"],["#","Toppings"],["Chicken","100 g (cooked pieces)"],["Jalapenos","2 tbsp"],["Spring onion","2 tbsp"],["Garlic mayo","2 tbsp (R079)"]],
m:["Cut potatoes into sticks, soak 20 min, dry. Fry at 175°C 5-6 min until golden (or bake frozen fries). Salt.","Cheese sauce: melt butter, add flour 1 min, add milk, whisk thick. Stir in cheddar off the heat.","Pile fries on a plate. Pour cheese sauce over.","Top with chicken, jalapenos, spring onion and drizzle garlic mayo."],
tip:"Pour the sauce just before serving so the fries stay crisp for longer.",k:"Wet potatoes splatter in hot oil. Dry them well.",
u:{m:["Aloo ki ungliyan kaatein, 20 min bhigoyein, khushk karein. 175°C par 5-6 min sunehra hone tak fry karein (ya frozen fries bake karein). Namak daalein.","Cheese sauce: butter pighlayein, flour 1 min, doodh daal kar ghaada phenten. Aanch se utaar kar cheddar milayein.","Fries plate par dherein. Upar cheese sauce daalein.","Chicken, jalapenos, spring onion daalein aur garlic mayo daal dein."],t:"Sauce serve se zara pehle daalein, fries der tak kurkuri rehti hain.",k:"Geeli aloo garam tel mein uchalti hai. Achi tarah khushk karein."}});

A({id:100,n:"Philly Cheese Steak Sandwich",g:"gri",e:"🥖",lv:3,ti:40,y:"3 sandwiches",o:"Hot pan · 8 min",
i:[["Beef","400 g (thin strips)"],["Onion","1 large (sliced)"],["Capsicum","1 (sliced)"],["Mushrooms","100 g (optional)"],["Oil","2 tbsp"],["Worcestershire sauce","1 tbsp"],["Salt","to taste"],["Black pepper","1/2 tsp"],["Mozzarella cheese","6 slices"],["Sub rolls","3"]],
m:["Freeze the beef 20 min, then slice paper-thin against the grain.","Saute onion, capsicum, mushrooms in oil until soft. Set aside.","Sear the beef on a very hot pan 2-3 min with salt, pepper, Worcestershire. Mix in the vegetables.","Pile into the split rolls, top with cheese. Grill 2 min until melted."],
tip:"Partly frozen meat slices very thin and cooks in 2 minutes.",k:"Overcooking thin beef makes it chewy. Sear it quickly.",
u:{m:["Gosht ko 20 min freeze karein, phir dane ke ulat kaghaz jaisa patla kaatein.","Pyaaz, capsicum aur mushrooms tel mein naram hone tak saute karein. Alag rakhein.","Gosht ko bohat garam pan par namak, mirch aur Worcestershire ke saath 2-3 min sear karein. Vegetables mila dein.","Cheeray hue rolls mein bharein, upar cheese rakhein. 2 min grill karein jab tak cheese pighal na jaye."],t:"Aadha jama hua gosht bohat patla kat'ta hai aur 2 min mein pak jata hai.",k:"Patla gosht zyada pakane se chabane wala ho jata hai. Jaldi sear karein."}});
})();
