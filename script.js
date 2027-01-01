'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const t=(ar,en)=>lang==='ar'?ar:en;
let lang='ar';try{lang=localStorage.getItem('samra-language')==='en'?'en':'ar'}catch{}
const PHONE='966599721275';
const svg=(body,cls='')=>`<svg class="${cls}" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const icons={
 v60:svg('<path d="M25 30h70L65 75H55L25 30ZM35 78h50M43 85v20h34V85M94 35c20-5 15 22-10 20M35 40l23 29M51 37l9 30M75 38L63 68"/>'),
 espresso:svg('<path d="M25 20h70v64H25zM36 33h48v18H36zM20 93h80M44 72v13h27V72M71 73c18-7 15 13 0 9M44 60h25M57 60v6"/>'),
 aeropress:svg('<path d="M42 15h36M48 15v22M72 15v22M36 38h48v48H36zM30 87h60M43 94v14h34V94M56 44v31M69 45h8M69 55h8M69 65h8"/>'),
 chemex:svg('<path d="M30 16h60L70 51l-3 11 29 38q5 10-9 10H33q-14 0-9-10l29-38-3-11L30 16ZM51 54h19M51 64h18M34 91h53"/>'),
 french:svg('<path d="M30 31h52v73H30zM25 30h62M56 30V12M46 12h20M37 82h38M56 38v42M83 42h16v44H84"/>'),
 cold:svg('<path d="M34 24h52v78q0 9-12 9H46q-12 0-12-9V24ZM31 17h58v8H31zM35 57h50M48 70h9v9h-9zM68 90h8v8h-8zM62 43l8-8"/>'),
 rinse:svg('<path d="M26 55h68L65 98H55L26 55ZM42 11h30l-6 20H46l-4-20M54 34v9M65 37v9M45 36v8M35 65l20 25M83 65L65 90"/>'),
 bloom:svg('<path d="M25 42h70L65 91H55L25 42ZM34 54h51M44 20l-2 8M62 13v10M78 20l3 8"/><circle cx="48" cy="62" r="3"/><circle cx="66" cy="58" r="4"/><circle cx="60" cy="75" r="3"/>'),
 pour:svg('<path d="M70 15q-20-3-24 15l19 12 24-17-19-10ZM48 31 29 49M28 52v15M20 71h67L62 108H47L20 71Z"/><path d="M34 83q15-12 37 0M43 91q9-7 19 0"/>'),
 taste:svg('<path d="M30 50h50v36q0 19-25 19T30 86V50ZM80 58q26-6 26 12T80 84M24 110h63M42 35c-12-13 13-13 0-27M61 35c-12-13 13-13 0-27"/>')
};
const botanical=(variant=0)=>svg(`<path d="M61 113C49 90 77 65 56 9" stroke-width="1.5"/><path d="M57 34C10 43 21 7 55 21M62 54C103 54 107 16 64 33M60 77C12 75 16 40 62 58M57 96C101 101 104 63 61 78" fill="currentColor" stroke="none"/><ellipse cx="${variant%2?39:82}" cy="${variant%2?100:17}" rx="9" ry="13" transform="rotate(30 60 60)" fill="currentColor" opacity=".55"/>`,'origin-art');
const coffees=[
 {"id":"simba","art":"assets/flavour-simba.webp","name":["سيمبا","Simba"],"country":["أوغندا","Uganda"],"code":"UG","group":"UG","color":"#f3ddbd","ink":"#925520","tags":[["مكسرات","Nuts"],["شوكولاتة","Chocolate"],["كراميل","Caramel"]],"method":"v60","process":["مجففة (طبيعية)","Natural"],"profile":["أوغندا · مجففة (طبيعية)","Uganda · Natural"],"choice":["إيحاءات المحصول بحسب أوريجنز: مكسرات، شوكولاتة، كراميل.","Coffee Origins lists nuts, chocolate and caramel notes."],"desc":["تواصل معنا لمعرفة الأوزان والأسعار المتاحة.","Contact us for available pack sizes and prices."],"variety":["تيبيكا","Typica"],"elevation":"1,300–1,900 m"},
 {"id":"sheba","art":"assets/flavour-sheba.webp","name":["شيبا","Sheba"],"country":["إثيوبيا","Ethiopia"],"code":"ET","group":"ET","color":"#ead9c9","ink":"#794428","tags":[["شوكولاتة","Chocolate"],["عسل","Honey"],["زهور","Floral"]],"method":"v60","process":["مغسولة","Washed"],"profile":["إثيوبيا · مغسولة","Ethiopia · Washed"],"choice":["إيحاءات المحصول بحسب أوريجنز: شوكولاتة، عسل، زهور.","Coffee Origins lists chocolate, honey and floral notes."],"desc":["تواصل معنا لمعرفة الأوزان والأسعار المتاحة.","Contact us for available pack sizes and prices."],"variety":["هيرلوم","Heirloom"]},
 {"id":"guji","name":["غوجي هامبيلا","Goji Hambela"],"country":["إثيوبيا","Ethiopia"],"code":"ET","color":"#dce5b5","ink":"#4e603c","tags":[["توت","Berry"],["ياسمين","Jasmine"],["حمضيات","Citrus"],["عسل","Honey"]],"group":"ET","method":"v60","desc":["تواصل معنا لمعرفة التوفّر والتحميص والأوزان والأسعار للدفعة الحالية.","Ask us about the current lot’s availability, roast, pack sizes and prices."],"art":"assets/flavour-guji.webp","region":["غوجي · هامبيلا","Guji · Hambela"],"process":["مجففة (طبيعية)","Natural"],"elevation":"1,900–2,150 m","profile":["فاكهي وزهري","Fruity & floral"],"choice":["اختره إذا كنت تحب التوت والحمضيات مع لمسة ياسمين وعسل.","Choose this for berry and citrus notes with jasmine and a hint of honey."]},
 {"id":"shalshali","name":["شلشلي","Shalshali"],"country":["إثيوبيا","Ethiopia"],"code":"ET","color":"#e7ced2","ink":"#8a525a","tags":[["تين","Fig"],["ياسمين","Jasmine"],["برتقال","Orange"],["شوكولاتة","Chocolate"]],"group":"ET","method":"v60","desc":["تواصل معنا لمعرفة التوفّر والتحميص والأوزان والأسعار للدفعة الحالية.","Ask us about the current lot’s availability, roast, pack sizes and prices."],"art":"assets/flavour-shalshali.webp","process":["مجففة (طبيعية)","Natural"],"elevation":"1,800–2,000 m","profile":["تين وشوكولاتة","Fig & chocolate"],"choice":["اختره إذا كنت تحب التين والشوكولاتة مع لمسة برتقال وياسمين.","Choose this for fig and chocolate notes with orange and jasmine."]},
 {"id":"shakisu","name":["شاكيسو غوجي","Shakiso Guji"],"country":["إثيوبيا","Ethiopia"],"code":"ET","color":"#e9edf3","ink":"#344c6a","tags":[["خوخ","Peach"],["توت أزرق","Blueberry"],["زهور","Floral"],["كراميل","Caramel"]],"group":"ET","method":"v60","desc":["تواصل معنا لمعرفة التوفّر والتحميص والأوزان والأسعار للدفعة الحالية.","Ask us about the current lot’s availability, roast, pack sizes and prices."],"art":"assets/flavour-shakisu.webp","region":["غوجي","Guji"],"process":["مجففة (طبيعية)","Natural"],"elevation":"1,950–2,100 m","profile":["فاكهة وكراميل","Fruit & caramel"],"choice":["اختره إذا كنت تحب الخوخ والتوت الأزرق مع إيحاءات زهرية وكراميل.","Choose this for peach and blueberry notes with florals and caramel."]},
 {"id":"bombe","name":["سيدامو آيلا بومبي","Sidamo Ayla Bombe"],"country":["إثيوبيا","Ethiopia"],"code":"ET","color":"#ead5b0","ink":"#806342","tags":[["توت أزرق","Blueberry"],["ياسمين","Jasmine"],["شوكولاتة بالحليب","Milk chocolate"]],"group":"ET","method":"v60","desc":["تواصل معنا لمعرفة التوفّر والتحميص والأوزان والأسعار للدفعة الحالية.","Ask us about the current lot’s availability, roast, pack sizes and prices."],"art":"assets/flavour-bombe.webp","region":["سيداما · بومبي","Sidama · Bombe"],"process":["مجففة (طبيعية)","Natural"],"profile":["قهوة إثيوبية مجففة","Natural Ethiopian coffee"],"choice":["ابدأ بالفلتر إذا أردت استكشاف هذه الدفعة. اسألنا عن إيحاءات تحميص نواة الحالي.","Start with filter to explore this coffee. Ask us for tasting notes on NAWA’s current roast."],"reference":{"name":"Kometa · Ayla Bombe"}},
 {"id":"excelso","name":["كولومبيا إكسلسو","Colombia Excelso"],"country":["كولومبيا","Colombia"],"code":"CO","color":"#c6d7d1","ink":"#3d665c","tags":[["كراميل","Caramel"],["شوكولاتة","Chocolate"],["قصب السكر","Sugarcane"],["حموضة","Bright acidity"]],"group":"CO","method":"espresso","desc":["تواصل معنا لمعرفة التوفّر والتحميص والأوزان والأسعار للدفعة الحالية.","Ask us about the current lot’s availability, roast, pack sizes and prices."],"art":"assets/flavour-excelso.webp","process":["مغسولة","Washed"],"elevation":"1,600–1,900 m","variety":["كاتورا","Caturra"],"profile":["شوكولاتة وكراميل","Chocolate & caramel"],"choice":["ابدأ بالإسبريسو إذا كنت تحب الشوكولاتة والكراميل مع حلاوة قصب السكر وحموضة واضحة. جرّبه أيضاً مع الحليب.","Start with espresso if you like chocolate and caramel, with sugarcane sweetness and bright acidity. Try it with milk, too."]},
 {"id":"la-guaca","name":["لي جواكا","La Guaca"],"country":["كوستاريكا","Costa Rica"],"code":"CR","color":"#f5ead7","ink":"#75491f","tags":[["فواكه استوائية","Tropical fruit"],["كراميل","Caramel"],["عسل","Honey"],["فواكه حمضية","Citrus fruit"]],"group":"CR","method":"v60","desc":["تواصل معنا لمعرفة التوفّر والتحميص والمعالجة والأوزان والأسعار للدفعة الحالية.","Ask us about the current lot’s availability, roast, process, pack sizes and prices."],"region":"Brunca","art":"assets/flavour-la-guaca.webp","profile":["فاكهي وحلو","Fruity & sweet"],"choice":["اختره إذا كنت تحب الفواكه الاستوائية والحمضيات مع إيحاءات العسل والكراميل. جرّبه بالفلتر ساخناً أو مثلّجاً.","Choose this for tropical fruit and citrus with honey and caramel notes. Try it as a hot or iced pour-over."],"originInfo":["تقع مزرعة لا جواكا في منطقة تشيرّيبّو في برونكا، وتديرها عائلة أورينيا.","La Guaca is in Chirripó, Brunca, and is run by the Ureña family."]}
];
const bi=a=>a[lang==='ar'?0:1];
const regionLabel=coffee=>Array.isArray(coffee.region)?bi(coffee.region):coffee.region;
const originLabel=coffee=>[bi(coffee.country),regionLabel(coffee)].filter(Boolean).join(' · ');
function coffeeArtwork(coffee){
 if(!coffee.art)return botanical(coffees.indexOf(coffee));
 return `<img class="flavour-photo" src="${coffee.art}" alt="" loading="lazy" decoding="async">`;
}
let filter='all',method='v60',dose=20,style='balanced',quizStep=0,answers=[],cart=[],preferenceMessage='';
try{const saved=JSON.parse(localStorage.getItem('samra-cart')||'[]');if(Array.isArray(saved))cart=saved.filter(x=>x&&coffees.some(c=>c.id===x.id)).map(x=>({id:x.id,qty:Math.min(20,Math.max(1,parseInt(x.qty)||1)),grind:['whole','filter','espresso','press'].includes(x.grind)?x.grind:'whole'}))}catch{}
const grindOptions=()=>[['whole',t('حبوب كاملة','Whole beans')],['filter',t('طحن للفلتر','Filter grind')],['espresso',t('طحن للإسبريسو','Espresso grind')],['press',t('طحن للفرنش برس','French press grind')]];
const methodNames=()=>({v60:'V60',espresso:t('إسبريسو','Espresso'),aeropress:'AeroPress',chemex:'Chemex',french:t('فرنش برس','French press'),cold:t('كولد برو','Cold brew')});
function saveCart(){try{localStorage.setItem('samra-cart',JSON.stringify(cart))}catch{}$('#cartCount').textContent=cart.reduce((n,x)=>n+x.qty,0)}
function notify(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(notify.timeout);notify.timeout=setTimeout(()=>$('#toast').classList.remove('show'),2400)}
function addCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty=Math.min(20,item.qty+1);else cart.push({id,qty:1,grind:'whole'});saveCart();notify(t('أُضيف إلى اختياراتك','Added to your selection'));renderCart()}
function coffeeTastingNotes(coffee){
 const label=coffee.reference?`<p class="coffee-reference">${t('إيحاءات مرجعية من دفعة آيلا بومبي أخرى','Tasting notes from another Ayla Bombe lot')}</p>`:'';
 return `${label}<div class="flavour-tags">${coffee.tags.map(note=>`<span>${bi(note)}</span>`).join('')}</div>`;
}
function coffeeChoice(coffee, detailed=false){
 const start=t('ابدأ بـ','Start with');
 const reference=coffee.reference;
 const origin=coffee.originInfo;
 return `<div class="coffee-choice"><strong>${bi(coffee.profile)}</strong><span>${start} ${methodNames()[coffee.method]}</span></div>
 ${detailed?`<p class="coffee-choice-copy">${bi(coffee.choice)}</p>`:''}
 ${detailed&&reference?`<p class="coffee-reference">${t('المصدر','Source')} · ${reference.name}</p>`:''}
 ${detailed&&origin?`<p class="coffee-reference">${bi(origin)} · 88 Graines</p>`:''}`;
}
function renderCollection(){const origins=new Map(coffees.map(c=>[c.group,bi(c.country)]));const filters=[['all',t('كل المحاصيل','All coffees')],...origins];$('#filters').innerHTML=filters.map(([v,l])=>`<button data-filter="${v}" data-origin="${v}" aria-pressed="${v===filter}" class="${v===filter?'active':''}">${l}</button>`).join('');$('#coffeeGrid').innerHTML=coffees.filter(c=>filter==='all'||c.group===filter).map(c=>`<article class="coffee-card" data-origin="${c.code}"><button class="coffee-art" data-detail="${c.id}" aria-label="${t('اكتشف','Explore')} ${bi(c.name)}" style="--tone:${c.color};--art-ink:${c.ink}"><span class="origin-code" dir="ltr" aria-hidden="true">${c.code}</span>${coffeeArtwork(c)}<span class="art-bottom">${bi(c.country)}</span></button><div class="coffee-info"><h3>${bi(c.name)}</h3>${regionLabel(c)?`<p class="coffee-origin">${regionLabel(c)}</p>`:''}${coffeeTastingNotes(c)}${coffeeChoice(c)}<div class="coffee-actions"><button class="detail-link" data-detail="${c.id}">${t('اكتشف المحصول ←','Meet this coffee →')}</button><button class="add-button" data-add="${c.id}" aria-label="${t('أضف','Add')} ${bi(c.name)}">+</button></div></div></article>`).join('')}
function showDetail(id){const c=coffees.find(x=>x.id===id);$('#coffeeDetail').innerHTML=`<div class="detail-art" data-origin="${c.code}" style="--tone:${c.color};--art-ink:${c.ink}"><span class="origin-code" dir="ltr" aria-hidden="true">${c.code}</span>${coffeeArtwork(c)}</div><h2 class="detail-country" data-origin="${c.code}">${bi(c.country)}</h2><p class="detail-coffee-name">${bi(c.name)}</p>${coffeeTastingNotes(c)}${coffeeChoice(c,true)}<p class="detail-description">${bi(c.desc)}</p><div class="detail-facts"><div><small>${t('المنشأ','ORIGIN')}</small><b>${originLabel(c)}</b></div>${c.process?`<div><small>${t('المعالجة','PROCESS')}</small><b>${bi(c.process)}</b></div>`:`<div><small>${t('الدفعة الحالية','CURRENT LOT')}</small><b>${t('اسألنا عن التحميص والمعالجة','Ask us about roast & process')}</b></div>`}${c.elevation?`<div><small>${t('الارتفاع','ELEVATION')}</small><b dir="ltr">${c.elevation}</b></div>`:''}${c.variety?`<div><small>${t('السلالة','VARIETY')}</small><b>${bi(c.variety)}</b></div>`:''}</div><div class="detail-actions"><button class="button dark" data-add="${c.id}">${t('أضف إلى اختياراتك +','Add to your selection +')}</button><button class="button" data-brew="${c.method}">${t('اختر وصفة تحضير ↗','Choose a brewing recipe ↗')}</button></div><p class="collection-note">${t('الصور تعبّر عن النكهات أو المنشأ. تحقّق من تفاصيل الدفعة والأوزان والأسعار معنا عبر واتساب.','The images illustrate tasting notes or origins. Confirm current lot details, pack sizes and prices with us on WhatsApp.')}</p>`;$('#coffeeDialog').showModal()}
function renderCart(){saveCart();$('#cartItems').innerHTML=cart.length?cart.map(item=>{const c=coffees.find(x=>x.id===item.id);return `<div class="cart-item"><div class="cart-item-top"><h3>${bi(c.name)}</h3><button class="remove-item" data-remove="${c.id}">${t('إزالة','Remove')}</button></div><div class="cart-options"><label>${t('الطحن','Grind')}<select data-grind="${c.id}">${grindOptions().map(([id,label])=>`<option value="${id}" ${id===item.grind?'selected':''}>${label}</option>`).join('')}</select></label><label>${t('عدد العبوات','Packs')}<select data-qty="${c.id}">${Array.from({length:20},(_,i)=>`<option value="${i+1}" ${item.qty===i+1?'selected':''}>${i+1}</option>`).join('')}</select></label></div></div>`}).join(''):`<p class="empty-cart">${t('لم تختر محصولاً بعد. أضف ما يعجبك من المجموعة ثم أرسله لنا.','Your selection is empty. Add a coffee from the collection, then send it to us.')}</p><button class="button dark" id="browseFromCart">${t('اكتشف المحاصيل','Explore the collection')}</button>`;$('#sendOrder').hidden=!cart.length}
function orderEnquiry(){const items=cart.map(x=>{const c=coffees.find(c=>c.id===x.id);return `${bi(c.name)} × ${x.qty} — ${grindOptions().find(g=>g[0]===x.grind)[1]}`}).join('\n');return t('مرحباً Nawa roastery، أرغب في الاستفسار عن:\n','Hello Nawa roastery, I would like to enquire about:\n')+items+t('\nيرجى تأكيد حجم العبوة، السعر، التوفّر وتفاصيل التوصيل.','\nPlease confirm pack sizes, prices, availability and delivery details.')}
function renderQuiz(){const questions=[{title:t('أي نكهة تجذبك؟','What flavours draw you in?'),options:[['floral','✿',t('زهري وفاكهي','Floral & fruity')],['balanced','◐',t('حلو ومتوازن','Sweet & balanced')],['rich','◒',t('كاكاو ومكسرات','Cocoa & nuts')],['curious','✳',t('أحب الاكتشاف','Surprise me')]]},{title:t('كيف تحضّر قهوتك غالباً؟','How do you usually brew?'),options:[['filter','▽',t('فلتر / V60','Filter / V60')],['espresso','▤',t('إسبريسو','Espresso')],['press','▥',t('فرنش برس','French press')],['new','↗',t('أبدأ رحلتي الآن','I’m just getting started')]]},{title:t('كيف تحب أن تشربها؟','How do you like your cup?'),options:[['black','◉',t('سادة، بكل تفاصيلها','Black, all the details')],['milk','◌',t('مع الحليب','With milk')],['iced','◇',t('باردة ومنعشة','Iced & refreshing')],['both','✳',t('أحب التنويع','A little of everything')]]}];if(quizStep<3){const q=questions[quizStep];$('#quiz').innerHTML=`<div class="quiz-top"><span>${t('دليلك لقهوتك','YOUR COFFEE MATCH')}</span><span>0${quizStep+1} / 03</span></div><div class="quiz-progress">${[0,1,2].map(i=>`<span class="${i<=quizStep?'done':''}"></span>`).join('')}</div><h3>${q.title}</h3><div class="quiz-options">${q.options.map(([value,symbol,label])=>`<button class="quiz-option" data-answer="${value}"><span class="symbol" aria-hidden="true">${symbol}</span>${label}</button>`).join('')}</div>${quizStep?`<button class="quiz-back" id="quizBack">${t('→ السابق','← Back')}</button>`:''}`;}else{const chosen=questions.map((q,i)=>q.options.find(o=>o[0]===answers[i])?.[2]||'');preferenceMessage=t('مرحباً Nawa roastery، هذه تفضيلاتي. أي دفعة متوفرة تناسبها؟\n','Hello Nawa roastery, these are my preferences. Which available lot would you suggest?\n')+chosen.join(' / ');$('#quiz').innerHTML=`<div class="quiz-result"><p class="result-label">${t('تفضيلاتك','YOUR PREFERENCES')} / 03</p><h3>${t('لنجد الدفعة المناسبة','Let’s find a suitable lot')}</h3><p>${chosen.join(' · ')}</p><p>${t('نحتاج نكهات الدفعة وتحميصها لتقديم اقتراح دقيق. أرسل تفضيلاتك لنا لنؤكّد الاختيار والتوفّر.','A reliable match needs current lot and roast details. Send your preferences so we can confirm a suitable coffee and availability.')}</p><button type="button" class="button dark" id="copyPreferences">${t('انسخ تفضيلاتك','Copy my preferences')}</button> <a class="text-link" href="#contact">${t('رقم التواصل','Contact number')}</a><br><button class="quiz-back" id="quizRestart">${t('جرّب من جديد','Start again')}</button></div>`;}}

const sources={
v60:{name:'Baratza · V60'},
iced:{name:'Vibrant Coffee Roasters · Iced V60'},
espresso:{name:'La Marzocco · Espresso ratios'},
aeropress:{name:'Fuglen · Upright AeroPress'},
chemex:{name:'Baratza · Chemex'},
french:{name:'Stumptown · French press'},
cold:{name:'HARIO · Cold brew bottle'}
};
const config={
v60:{min:10,max:40,dose:20,ratio:16,temp:'98',time:['أقل من 3 د','Under 3 min'],grind:['متوسط إلى متوسط خشن','Medium to medium-coarse']},
espresso:{min:14,max:22,dose:18,ratio:2,temp:'93',time:['نحو 30 ث','About 30 s'],grind:['ناعم؛ اضبطه بالتذوّق','Fine; dial in to taste']},
aeropress:{min:12,max:15,dose:15,ratio:200/15,temp:'92–93',time:['نحو 1:30','About 1:30'],grind:['اضبط لطريقة AeroPress','Dial in for AeroPress']},
chemex:{min:20,max:50,dose:50,ratio:16,temp:'≈96',time:['نحو 5 د','About 5 min'],grind:['متوسط خشن','Medium-coarse']},
french:{min:15,max:56,dose:56,ratio:850/56,temp:'≈96',time:['الكبس عند 4:00','Press at 4:00'],grind:['خشن','Coarse']},
cold:{min:55,max:55,dose:55,ratio:700/55,temp:'',time:['8 ساعات','8 hours'],grind:['متوسط ناعم','Medium-fine']}
};
let timerInterval=null,timerStart=0,elapsed=0;
let guidedBrew=false, brewStep=0;
function resetTimer(){clearInterval(timerInterval);timerInterval=null;elapsed=0;$('#timer').textContent='00:00';$('#timerToggle').textContent=t('ابدأ','Start')}
function tick(){const seconds=Math.floor((elapsed+(timerInterval?Date.now()-timerStart:0))/1000);$('#timer').textContent=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`}
function toggleTimer(){if(timerInterval){elapsed+=Date.now()-timerStart;clearInterval(timerInterval);timerInterval=null;$('#timerToggle').textContent=t('أكمل','Resume')}else{timerStart=Date.now();timerInterval=setInterval(tick,250);$('#timerToggle').textContent=t('إيقاف','Pause')}tick()}
function referenceDose(){return method==='v60'&&style==='iced'?21:config[method].dose}
function restartBrew(){brewStep=0;resetTimer();renderBrew()}
function selectMethod(m){method=m;dose=referenceDose();restartBrew()}
function setDose(value){
 const {min,max}=config[method];
 const next=Math.min(max,Math.max(min,Math.round(value)));
 if(next!==dose){dose=next;restartBrew()}
}
function renderBrewSteps(steps){
 $('#guideToggle').setAttribute('aria-pressed',String(guidedBrew));
 $('#guideToggle').textContent=guidedBrew?t('عرض جميع الخطوات','Show all steps'):t('حضّر خطوة بخطوة','Brew step by step');
 $('#guideNavigation').hidden=!guidedBrew;
 $('#stepBack').disabled=brewStep===0;
 $('#stepNext').disabled=brewStep===steps.length-1;
 $('#guideProgress').textContent=guidedBrew?t(`الخطوة ${brewStep+1} من ${steps.length}`,`Step ${brewStep+1} of ${steps.length}`):'';
 $('#recipeSteps').innerHTML=steps.map(([title,body],i)=>`<li value="${i+1}"${guidedBrew&&i!==brewStep?' hidden':''}><div><strong>${title}</strong><p>${body}</p></div></li>`).join('');
}
function moveBrewStep(change){
 const steps=recipe().steps;
 brewStep=Math.min(steps.length-1,Math.max(0,brewStep+change));
 renderBrewSteps(steps);
}
function recipe(){
 const c={...config[method]},iced=method==='v60'&&style==='iced';
 if(iced){c.ratio=365/21;c.temp='99–99.5';c.grind=['متوسط ناعم؛ أنعم قليلاً من V60 الساخن','Medium-fine; slightly finer than hot V60'];c.time=['تقريباً 2:00–2:30','Roughly 2:00–2:30']}
 const baseDose=referenceDose(),scaled=dose!==baseDose,source=sources[iced?'iced':method];
 const hot=iced?Math.round(dose*215/21):Math.round(dose*c.ratio),ice=iced?Math.round(dose*150/21):0,total=hot+ice;
 const step=(ar,en,arBody,enBody)=>[t(ar,en),t(arBody,enBody)];let steps=[],tip='';
 if(method==='v60'&&!iced){
 const bloom=dose*2,targets=[];for(let w=bloom+Math.round(dose*5);w<total;w+=Math.round(dose*5))targets.push(w);targets.push(total);
 steps=[step('جهّز الأداة','Prepare',`اغسل الفلتر وتخلّص من ماء الغسل. أضف ${dose} غ بن، ثم صفّر الميزان.`,`Rinse the filter; discard rinse water. Add ${dose} g coffee and tare the scale.`),step('الترطيب','Bloom',`ابدأ المؤقّت مع أول ماء. صب ${bloom} غ، وحرّك برفق لتبليل البن. انتظر حتى 0:30.`,`Start timing with the first water. Pour ${bloom} g, gently swirl to wet the grounds, and wait until 0:30.`),step('الصب','Pour',`صب بدوائر هادئة إلى الأوزان التراكمية: ${targets.join(' ← ')} غ. انتظر نحو 10 ثوانٍ بين الصبّات.`,`Pour gently in circles to cumulative readings of ${targets.join(' → ')} g. Pause about 10 seconds between pours.`),step('التذوّق','Taste','اتركها تقطر، ثم حرّك الإبريق. اضبط الطحن حسب المذاق، ولا تطارد الزمن وحده.','Let it drain and swirl the server. Adjust grind by taste; do not chase time alone.')];
 tip=t('مرجع الزمن لجرعة 20 غ فقط. استخدم أداة تتّسع لجرعتك وماءً صالحاً للشرب.','The time reference is for 20 g only. Use a brewer suited to your dose and potable water.');
 }else if(iced){const bloom=Math.round(dose*65/21);
 steps=[step('جهّز الثلج','Prepare the ice',`اغسل الفلتر في وعاء آخر. ضع ${ice} غ ثلج في الإبريق، وأضف ${dose} غ بن للأداة ثم صفّر الميزان.`,`Rinse into another vessel. Put ${ice} g ice in the server; add ${dose} g coffee to the dripper and tare.`),step('الترطيب','Bloom',`ابدأ المؤقّت وصب نحو ${bloom} غ ماء. بلّل كل البن وانتظر حتى 0:45.`,`Start timing and pour about ${bloom} g water. Wet all grounds and wait until 0:45.`),step('الصب فوق الثلج','Brew over ice',`أكمل إلى ${hot} غ ماء ساخن إجمالاً.${scaled?'':' استهدف نهاية الصب عند نحو 1:10.'} الثلج منفصل عن هذه القراءة.`,`Continue to ${hot} g total hot water.${scaled?'':' Aim to finish pouring around 1:10.'} Ice is separate from this reading.`),step('حرّك وقدّم','Swirl & serve','حرّك الأداة بلطف، واترك القهوة تقطر على الثلج. قدّم فوق ثلج إضافي حسب الرغبة.','Swirl gently and let coffee drain onto the ice. Serve over extra ice if desired.')];
 tip=t('المرجع: 21 غ بن + 215 غ ماء ساخن + 150 غ ثلج. الوزن النهائي أقل بسبب الماء المحتجز في البن؛ الثلج الإضافي يغيّر التخفيف.','Reference: 21 g coffee + 215 g hot water + 150 g ice. Grounds retain water, so final yield is lower; serving ice changes dilution.');
 }else if(method==='espresso'){
 steps=[step('جهّز السلة','Prepare the basket',`استخدم سلة تناسب ${dose} غ. وزّع البن واكبس بشكل مستوٍ.`,`Use a basket rated for ${dose} g. Distribute grounds and tamp level.`),step('استخلص بالوزن','Extract by weight',`ابدأ المؤقّت مع تشغيل المضخة، وأوقف الشوت عند ${total} غ في الكوب.`,`Start timing with the pump; stop the shot at ${total} g in the cup.`),step('اضبط حسب المذاق','Dial in','نحو 30 ثانية نقطة بداية. عدّل الطحن مع تثبيت الجرعة والناتج، وتذوّق النتيجة.','About 30 seconds is a starting point. Adjust grind with dose and output fixed, then taste.')];
 tip=t('1:2 تعني وزن البن إلى وزن الإسبريسو، لا ماء الخزان. 93°م إعداد بداية إن أمكن ضبط الآلة؛ التحميص والآلة يؤثران في النتيجة.','1:2 means dry coffee to espresso output, not reservoir water. 93°C is a starting setting if adjustable; roast and machine affect the result.');
 }else if(method==='aeropress'){
 steps=[step('جهّز بالطريقة العادية','Set up upright','ثبّت الفلتر والغطاء، واشطفهما. ضع الأداة فوق كوب ثابت يتحمّل الضغط.','Fit and rinse the filter and cap. Set the upright brewer on a sturdy, suitable mug.'),step('صب وحرّك','Pour & stir',`أضف ${dose} غ بن. ابدأ المؤقّت مع صب ${hot} غ ماء. حرّك أربع مرات، ثم أدخل المكبس قليلاً.`,`Add ${dose} g coffee. Start timing as you pour ${hot} g water. Stir four times and insert the plunger slightly.`),step('عند 1:00','At 1:00','ارفع المكبس بحذر، وحرّك أربع مرات مجدداً. أعد المكبس واضغط برفق نحو 20 ثانية.','Carefully lift the plunger, stir four times again, then reinsert and press gently for about 20 seconds.'),step('أكمل','Finish','الوصفة المرجعية تنتهي قرب 1:30 من أول صب. لا تجبر المكبس عند المقاومة.','The reference brew finishes around 1:30 from the first pour. Never force a resistant plunger.')];
 tip=t('مرجع Fuglen بالطريقة العادية. لا تتجاوز سعة موديل أداتك؛ وصف الطحن الدقيق غير محدّد في المصدر.','Fuglen’s upright method. Respect your model’s capacity; the source does not specify an exact grind setting.');
 }else if(method==='chemex'){
 const bloom=dose*2,targets=[];for(let w=bloom+Math.round(dose*2.8);w<hot;w+=Math.round(dose*2.8))targets.push(w);targets.push(hot);
 steps=[step('جهّز الفلتر','Prepare the filter','وجّه الجانب ثلاثي الطبقات نحو الفوهة، واشطف الفلتر ثم تخلّص من الماء.','Place the three-layer side toward the spout. Rinse and discard the water.'),step('الترطيب','Bloom',`أضف ${dose} غ بن. ابدأ التوقيت وصب ${bloom} غ ماء، وحرّك بلطف. انتظر حتى 0:30.`,`Add ${dose} g coffee. Start timing, pour ${bloom} g water and stir gently. Wait until 0:30.`),step('صب على دفعات','Pour in stages',`صب بهدوء إلى القراءات التراكمية: ${targets.join(' ← ')} غ، مع فواصل قصيرة.`,`Pour steadily to cumulative readings of ${targets.join(' → ')} g, with short pauses.`),step('اتركها تقطر','Drain','اترك مساحة آمنة أعلى الأداة. عند انتهاء التقطير ارفع الفلتر وحرّك الإبريق.','Keep safe headroom in the brewer. After drainage, remove the filter and swirl.')];
 tip=t('مرجع 50 غ/800 غ يحتاج Chemex مناسب السعة. المصدر يستخدم 205°F (نحو 96°C). الزمن يتأثر بالطحن والصب.','The 50 g/800 g reference needs a suitably sized Chemex. The source uses 205°F (about 96°C). Grind and pouring affect time.');
 }else if(method==='french'){
 steps=[step('جهّز وصب','Prepare & pour',`سخّن الأداة وتخلّص من ماء التسخين. أضف ${dose} غ بن، ثم ابدأ المؤقّت وصب ${Math.round(dose*450/56)} غ ماء.`,`Preheat and discard rinse water. Add ${dose} g coffee; start timing and pour ${Math.round(dose*450/56)} g water.`),step('عند 1:00','At 1:00',`حرّك البن ثم أكمل الماء حتى ${hot} غ إجمالاً. أعد الغطاء دون كبس.`,`Stir, then add water to ${hot} g total. Replace the lid without plunging.`),step('عند 4:00','At 4:00','انقل الأداة عن الميزان إلى سطح ثابت، واكبس برفق. توقّف عند مقاومة شديدة.','Move off the scale onto a stable surface and press gently. Stop if resistance is high.'),step('قدّم','Serve','صب القهوة كلها في الأكواب أو إبريق آخر.','Decant all coffee into cups or another server.')];
 tip=t('المرجع 56 غ/850 غ في فرنش برس 8 أكواب. احسب الوقت من أول صب؛ استخدم حجماً مناسباً للأداة.','Reference: 56 g/850 g in an 8-cup press. Time starts with the first pour; use a suitable brewer size.');
 }else if(method==='cold'){
 steps=[step('جهّز قارورة HARIO','Prepare the HARIO bottle','أضف 55 غ بن إلى مصفاة قارورة HARIO المخصّصة، وثبّت الأجزاء حسب تعليمات المنتج.','Put 55 g coffee in the HARIO bottle’s strainer and assemble following its instructions.'),step('أضف الماء','Add water','أضف نحو 700 مل ماء صالح للشرب. أغلق القارورة ورجّها برفق.','Add about 700 ml potable water. Seal and gently shake.'),step('انقع مبرداً','Refrigerate','انقع داخل الثلاجة 8 ساعات. استخدم تذكيراً هاتفياً، لا مؤقّت الصفحة الطويل.','Refrigerate for eight hours. Use a phone reminder rather than a long-running page timer.'),step('قدّم','Serve','حرّك القارورة برفق قبل التقديم. احتفظ بالقهوة مبردة واستمتع بها طازجة؛ لا يلزم تخفيف ثابت.','Gently mix before serving. Keep refrigerated and enjoy fresh; no fixed dilution is required.')];
 tip=t('هذه وصفة قارورة HARIO (55 غ/نحو 700 مل)، وليست وصفة مركز 1:8. لم نوسّع جرعتها لأوعية أخرى.','This is HARIO’s bottle recipe (55 g/about 700 ml), not a 1:8 concentrate. It is not scaled to other containers.');
 }
 const scalingNote=scaled?t(`الكميات محسوبة نسبياً من جرعة المرجع (${baseDose} غ)، وليست وصفة مجرّبة لهذه الجرعة. عدّل الطحن والتوقيت والسعة.`,`Amounts are scaled from the ${baseDose} g reference, not brew-tested at this dose. Adjust grind, timing and brewer capacity.`):t('تلخيص بتصرّف للمصدر، لا اعتماد منه لNawa roastery. اضبط النتيجة بالتذوّق.','Adapted summary of the source, not its endorsement of Nawa roastery. Adjust by taste.');
 return{...c,baseDose,scaled,source,iced,total,hot,ice,steps,tip,scalingNote};
}
function liquidSummary(r){return r.iced?`${r.hot} g ${t('ماء ساخن','hot water')} + ${r.ice} g ${t('ثلج','ice')}`:method==='cold'?`${r.hot} ml ${t('ماء تقريباً','water, approximately')}`:`${r.total} g ${method==='espresso'?t('إسبريسو ناتج','espresso output'):t('ماء','water')}`}
function recipeText(){const r=recipe();return `Nawa roastery · ${methodNames()[method]}${r.iced?t(' المثلّج',' · Iced'):''}\n${dose} g ${t('بن','coffee')} · ${liquidSummary(r)}\n${method==='cold'?t('في الثلاجة','Refrigerated'):r.temp+'°C'} · ${bi(r.grind)}\n${t('زمن جرعة المرجع','Reference-dose timing')}: ${bi(r.time)} (${r.baseDose} g)\n${r.scalingNote}\n`+r.steps.map(([a,b],i)=>`${i+1}. ${a}: ${b}`).join('\n')+`\n${r.tip}\n${t('المصدر','Source')}: ${r.source.name}`}
function renderBrew(){const r=recipe();$('#methods').innerHTML=Object.keys(config).map(m=>`<button class="method ${method===m?'active':''}" data-method="${m}" aria-pressed="${method===m}">${icons[m]}<span>${methodNames()[m]}</span></button>`).join('');$('#styleControl').hidden=method!=='v60';$('#brewStyle').innerHTML=[['balanced',t('ساخن — Baratza','Hot — Baratza')],['iced',t('مثلّج — Vibrant','Iced — Vibrant')]].map(([v,l])=>`<option value="${v}" ${style===v?'selected':''}>${l}</option>`).join('');$('#dose').min=r.min;$('#dose').max=r.max;$('#dose').value=dose;$('#dose').disabled=method==='cold';$('#doseValue').textContent=dose+' g';$('#doseDown').disabled=dose<=r.min;$('#doseUp').disabled=dose>=r.max;$('#doseDown').setAttribute('aria-label',t('إنقاص الجرعة غراماً واحداً','Decrease dose by 1 gram'));$('#doseUp').setAttribute('aria-label',t('زيادة الجرعة غراماً واحداً','Increase dose by 1 gram'));$('#doseMin').textContent=r.min+' g';$('#doseMax').textContent=r.max+' g';$('#referenceDose').textContent=t(`استخدم جرعة المرجع: ${r.baseDose} غ`,`Use reference dose: ${r.baseDose} g`);$('#ratioNote').textContent=method==='cold'?t('55 غ بن : نحو 700 مل ماء','55 g coffee : about 700 ml water'):r.iced?t('وزن الماء الساخن والثلج محسوبان بشكل منفصل.','Hot water and ice are calculated separately.'):`1:${Number(r.ratio.toFixed(2))} · `+(method==='espresso'?t('بن : إسبريسو ناتج','coffee : espresso output'):t('بن : ماء','coffee : water'));if(r.scaled)$('#ratioNote').textContent+=' · '+t('كميات محسوبة؛ التوقيت مرجعي ويحتاج ضبطاً.','Scaled amounts; timings are references and need adjustment.');$('#recipeTitle').textContent=methodNames()[method]+(r.iced?t(' المثلّج',' · Iced'):'');const metrics=[[r.iced?`${r.hot} + ${r.ice} g`:r.total+(method==='cold'?' ml':' g'),r.iced?t('ماء ساخن + ثلج','Hot water + ice'):method==='espresso'?t('الإسبريسو الناتج','Espresso output'):t('الماء المضاف','Water added')],[method==='cold'?t('في الثلاجة','Refrigerated'):r.temp+'°C',t('الحرارة','Temperature')],[bi(r.grind),t('الطحن','Grind')],[r.scaled?t('قابل للتعديل','Adjust to taste'):bi(r.time),r.scaled?t('التوقيت يحتاج ضبطاً','Timing needs adjustment'):t('زمن جرعة المرجع','Reference-dose time')]];$('#metrics').innerHTML=metrics.map(([v,l])=>`<div class="metric"><b>${v}</b><small>${l}</small></div>`).join('');renderBrewSteps(r.steps);$('#recipeTip').textContent=r.tip;$('#recipeSource').innerHTML=`<strong>${t('مرجع الوصفة','Recipe reference')}</strong><p>${r.source.name}</p><p>${r.scalingNote}</p>`;$('#timerToggle').disabled=method==='cold';$('#timer').setAttribute('aria-label',method==='cold'?t('استخدم تذكيراً هاتفياً لمدة 8 ساعات','Use a phone reminder for 8 hours'):t('الوقت المنقضي','Elapsed time'));$('#timerToggle').textContent=timerInterval?t('إيقاف','Pause'):elapsed?t('أكمل','Resume'):t('ابدأ','Start')}

function renderAcademy(){const lessons=[['rinse',t('اغسل الفلتر','Rinse the filter'),t('اطوِ حافة الفلتر وضعه في الأداة، ثم اغسله بماء ساخن. تخلّص من ماء الغسل قبل إضافة البن.','Fold the paper seam, fit the filter and rinse with hot water. Discard the rinse water before adding coffee.')],['bloom',t('امنح البن وقتاً','Give it a moment'),t('بلّل كل البن واتركه 30–45 ثانية. الترطيب يساعد على خروج الغاز وتهيئة البن للصب التالي.','Wet all the grounds and wait 30–45 seconds. The bloom releases gas and prepares the bed for the next pour.')],['pour',t('صبّ بثبات','Keep the pour steady'),t('صب قريباً من سطح البن بحركة لطيفة. تابع الوزن على الميزان، وتجنّب صبّ الماء مباشرة على الورق.','Pour close to the coffee bed with a gentle motion. Follow the scale and avoid pouring directly onto the paper.')],['taste',t('تذوّق وتعلّم','Taste, then learn'),t('حرّك الإبريق قبل التقديم. تذوّق القهوة وهي دافئة ثم أبرد قليلاً؛ قد تكتشف نكهات لم تلاحظها أولاً.','Swirl the server before serving. Taste warm, then a little cooler; flavours may appear that you missed at first.')]];$('#lessons').innerHTML=lessons.map(([icon,title,text],i)=>`<article class="lesson"><div class="illustration"><span>0${i+1}</span>${icons[icon]}</div><h3>${title}</h3><p>${text}</p></article>`).join('');const fixes=[[t('حامضة أكثر من اللازم؟','Too sour or sharp?'),t('إذا كانت الحموضة حادّة والكوب فارغاً، جرّب طحناً أنعم قليلاً مع تثبيت باقي الوصفة. التحميص الفاتح قد يحتاج ماءً أسخن. الحموضة الفاكهية اللطيفة قد تكون جزءاً من طابع البن.','If acidity feels sharp and the cup hollow, try a slightly finer grind while keeping the recipe fixed. Lighter roasts may need hotter water. Pleasant fruit-like acidity can be part of the coffee’s character.')],[t('مرّة أو جافّة؟','Too bitter or drying?'),t('ابدأ بطحن أخشن قليلاً وقلّل التحريك الزائد. جرّب خفض الحرارة مع التحميص الداكن. نظافة الأدوات والماء المستخدم يؤثران أيضاً.','Start with a slightly coarser grind and less agitation. Try a lower temperature for darker roasts. Clean equipment and your brewing water also matter.')],[t('خفيفة أكثر مما تحب؟','Too weak or watery?'),t('قلّل الماء قليلاً مقابل نفس كمية البن. إذا كانت خفيفة وحامضة معاً، جرّب تحسين الاستخلاص بطحن أنعم قبل زيادة الجرعة.','Use a little less water for the same dose. If it is both weak and sour, try improving extraction with a finer grind before increasing the dose.')],[t('كيف أحافظ على البن؟','How should I store my beans?'),t('احتفظ بالبن في عبوة محكمة، بعيداً عن الحرارة والضوء والرطوبة. اطحن قبل التحضير مباشرة، واسألنا عن تاريخ التحميص وفترة الراحة المناسبة للدفعة.','Store beans in a sealed container away from heat, light and moisture. Grind just before brewing, and ask us about the roast date and suitable resting time for the current lot.')]];$('#troubleshooting').innerHTML=fixes.map(([title,body])=>`<details><summary>${title}</summary><p>${body}</p></details>`).join('')}
function translate(){document.documentElement.lang=lang;$$('[data-alt-ar]').forEach(el=>el.alt=el.dataset[lang==='ar'?'altAr':'altEn']);$('#coffeeDialog').setAttribute('aria-label',t('تفاصيل المحصول','Coffee details'));$('#cartDialog').setAttribute('aria-label',t('استفسار الطلب','Order enquiry'));$('.header nav').setAttribute('aria-label',t('التنقل الرئيسي','Main navigation'));$('#filters').setAttribute('aria-label',t('تصفية المحاصيل','Filter coffees'));$('#methods').setAttribute('aria-label',t('طرق التحضير','Brewing methods'));document.documentElement.dir=lang==='ar'?'rtl':'ltr';$$('[data-ar][data-en]').forEach(el=>el.innerHTML=el.dataset[lang]);$('#language').textContent=lang==='ar'?'EN':'عربي';$('#language').setAttribute('aria-label',lang==='ar'?'Switch to English':'التبديل إلى العربية');$$('.close-dialog').forEach(b=>b.setAttribute('aria-label',t('إغلاق','Close')));renderCollection();renderQuiz();renderBrew();renderAcademy();renderCart();try{localStorage.setItem('samra-language',lang)}catch{}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.filter){filter=b.dataset.filter;renderCollection()}if(b.dataset.detail)showDetail(b.dataset.detail);if(b.dataset.add)addCart(b.dataset.add);if(b.dataset.method)selectMethod(b.dataset.method);if(b.dataset.answer){answers[quizStep]=b.dataset.answer;quizStep++;renderQuiz()}if(b.dataset.close)$('#'+b.dataset.close).close();if(b.dataset.brew){$('#coffeeDialog').close();selectMethod(b.dataset.brew);$('#brew').scrollIntoView()}if(b.dataset.remove){cart=cart.filter(x=>x.id!==b.dataset.remove);renderCart()}if(b.id==='copyPreferences')copySiteText(preferenceMessage,t('تم نسخ تفضيلاتك','Preferences copied'));if(b.id==='quizBack'){quizStep--;renderQuiz()}if(b.id==='quizRestart'){quizStep=0;answers=[];renderQuiz()}if(b.id==='browseFromCart'){$('#cartDialog').close();$('#collection').scrollIntoView()}});
$('#language').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';translate()});
$('#openCart').addEventListener('click',()=>{renderCart();$('#cartDialog').showModal()});
$('#dose').addEventListener('input',e=>setDose(Number(e.target.value)));
$('#doseDown').addEventListener('click',()=>setDose(dose-1));
$('#doseUp').addEventListener('click',()=>setDose(dose+1));
$('#brewStyle').addEventListener('change',e=>{style=e.target.value;dose=referenceDose();restartBrew()});
$('#referenceDose').addEventListener('click',()=>{dose=referenceDose();restartBrew()});
$('#guideToggle').addEventListener('click',()=>{guidedBrew=!guidedBrew;renderBrewSteps(recipe().steps)});
$('#stepBack').addEventListener('click',()=>moveBrewStep(-1));
$('#stepNext').addEventListener('click',()=>moveBrewStep(1));
$('#timerToggle').addEventListener('click',toggleTimer);$('#timerReset').addEventListener('click',resetTimer);
$('#cartItems').addEventListener('change',e=>{if(e.target.dataset.grind){cart.find(x=>x.id===e.target.dataset.grind).grind=e.target.value}if(e.target.dataset.qty){const item=cart.find(x=>x.id===e.target.dataset.qty);item.qty=Math.min(20,Math.max(1,parseInt(e.target.value)||1));e.target.value=item.qty}saveCart()});
async function copySiteText(text,success){
 try{
  if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);
  else{
   const area=document.createElement('textarea');
   area.value=text;
   document.body.appendChild(area);
   area.select();
   const copied=document.execCommand('copy');
   area.remove();
   if(!copied)throw Error('copy');
  }
  notify(success);
 }catch{notify(t('تعذّر النسخ','Could not copy'))}
}
$('#copyRecipe').addEventListener('click',()=>copySiteText(recipeText(),t('تم نسخ الوصفة','Recipe copied')));
$('#contactWhatsApp').addEventListener('click',()=>copySiteText('+'+PHONE,t('تم نسخ رقم واتساب','WhatsApp number copied')));
$('#sendOrder').addEventListener('click',()=>copySiteText(orderEnquiry(),t('تم نسخ استفسار الطلب','Order enquiry copied')));
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
function setupRitualCarousel(){
 const deck=$('#ritualCarousel');
 const stage=$('#ritualStage');
 const slides=$$('.ritual-slide');
 const dots=$$('[data-ritual-slide]');
 const play=$('#ritualPlay');
 const status=$('#ritualStatus');
 let active=0, interval=null, touch=null;

 function render(announce=false){
  deck.setAttribute('aria-label',t('طقوس القهوة','Coffee rituals'));
  $('#ritualPrevious').setAttribute('aria-label',t('الصورة السابقة','Previous slide'));
  $('#ritualNext').setAttribute('aria-label',t('الصورة التالية','Next slide'));
  play.textContent=interval?'Ⅱ':'▶';
  play.setAttribute('aria-label',interval?t('إيقاف العرض','Pause slideshow'):t('تشغيل العرض','Play slideshow'));
  slides.forEach((slide,i)=>{
   if(slide.hidden!==(i!==active))slide.hidden=i!==active;
   dots[i].setAttribute('aria-label',slide.querySelector('h2').textContent);
   if(i===active)dots[i].setAttribute('aria-current','true');
   else dots[i].removeAttribute('aria-current');
  });
  status.textContent=announce?`${active+1} / ${slides.length} · ${slides[active].querySelector('h2').textContent}`:'';
 }
 function stop(){
  if(interval===null)return;
  clearInterval(interval);
  interval=null;
  render();
 }
 function show(next,manual=true){
  if(manual)stop();
  active=(next+slides.length)%slides.length;
  render(manual);
 }
 $('#ritualPrevious').addEventListener('click',()=>show(active-1));
 $('#ritualNext').addEventListener('click',()=>show(active+1));
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>show(i)));
 play.addEventListener('click',()=>{
  if(interval!==null){stop();return}
  interval=setInterval(()=>show(active+1,false),7000);
  render();
 });
 deck.addEventListener('focusin',event=>{if(event.target!==play)stop()});
 stage.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')stop()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 stage.addEventListener('touchstart',event=>{
  const finger=event.touches[0];
  touch=event.touches.length===1?[finger.clientX,finger.clientY]:null;
 },{passive:true});
 stage.addEventListener('touchend',event=>{
  if(!touch)return;
  const finger=event.changedTouches[0];
  const dx=finger.clientX-touch[0],dy=finger.clientY-touch[1];
  touch=null;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))show(active+(dx<0?1:-1)*(lang==='ar'?-1:1));
 },{passive:true});
 stage.addEventListener('touchcancel',()=>{touch=null});
 $('#language').addEventListener('click',()=>render());
 render();
}

$('#year').textContent=new Date().getFullYear();translate();setupRitualCarousel();

