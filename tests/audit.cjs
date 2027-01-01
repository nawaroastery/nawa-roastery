const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../script.js','utf8');
const els=new Map();function el(id){if(!els.has(id))els.set(id,{innerHTML:'',textContent:'',value:'',setAttribute(){},showModal(){},classList:{add(){},remove(){}}});return els.get(id)}
const ctx=vm.createContext({document:{documentElement:{},querySelector:el,querySelectorAll:()=>[]},localStorage:{getItem:()=>null,setItem(){}},setTimeout,clearTimeout,setInterval,clearInterval,Date,console});
vm.runInContext(src.slice(0,src.indexOf("document.addEventListener('click'")),ctx);
const run=s=>vm.runInContext(s,ctx);let checks=0;
for(const language of ['ar','en']){
 run(`lang='${language}'`);
 for(const [m,st,d,total,hot,ice] of [['v60','balanced',20,320,320,0],['v60','iced',21,365,215,150],['espresso','balanced',18,36,36,0],['aeropress','balanced',15,200,200,0],['chemex','balanced',50,800,800,0],['french','balanced',56,850,850,0],['cold','balanced',55,700,700,0]]){
 const r=run(`method='${m}';style='${st}';dose=${d};recipe()`);assert.equal(r.total,total);assert.equal(r.hot,hot);assert.equal(r.ice,ice);assert.equal(r.scaled,false);assert(r.source.name);run('renderBrew()');const copy=run('recipeText()');assert(copy.includes(r.source.name));assert(!copy.includes('https://'));assert(!/undefined|NaN/.test(copy));if(ice){assert(copy.includes('215 g'));assert(copy.includes('150 g'));assert(!copy.includes('365 g water'));}checks++;
 const bounds=run('config[method]');for(let n=bounds.min;n<=bounds.max;n++){run(`dose=${n}`);const p=run('recipe()');assert(Number.isInteger(p.total)&&p.total>0);assert.equal(p.total,p.hot+p.ice);assert.equal(p.scaled,n!==p.baseDose);run('renderBrew()');assert(!/NaN|undefined/.test(el('#metrics').innerHTML));if(p.scaled)assert(!el('#metrics').innerHTML.includes(p.time[language==='ar'?0:1]));checks++;}
 }
 run('translate()');for(const [f,expected] of Object.entries({all:8,ET:5,CO:1,CR:1,UG:1})){run(`filter='${f}';renderCollection()`);const html=el('#coffeeGrid').innerHTML;assert.equal((html.match(/class="coffee-card"/g)||[]).length,expected);assert.equal((html.match(/class="flavour-photo"/g)||[]).length,expected);assert(!/mogiana|drugar/i.test(html));if(f==='CR')assert(html.includes('Brunca'));checks++;}
 for(const a of ['floral','balanced','rich','curious'])for(const b of ['filter','espresso','press','new'])for(const c of ['black','milk','iced','both']){run(`quizStep=3;answers=['${a}','${b}','${c}'];renderQuiz()`);assert(el('#quiz').innerHTML.includes('id="copyPreferences"'));assert(run('preferenceMessage').length>20);assert(!el('#quiz').innerHTML.includes('data-detail='));checks++;}
 for(const [id,name,altitude] of [['guji',language==='ar'?'غوجي هامبيلا':'Goji Hambela','1,900–2,150 m'],['shakisu',language==='ar'?'شاكيسو غوجي':'Shakiso Guji','1,950–2,100 m']]){
  run(`showDetail('${id}')`);const detail=el('#coffeeDetail').innerHTML;
  assert(detail.includes(name)&&detail.includes(altitude)&&detail.includes(language==='ar'?'مجففة':'Natural'));
  assert(detail.includes('flavour-photo'));checks++;
 }
 for(const id of ['simba','sheba']){
  run(`showDetail('${id}')`);const asset=`assets/flavour-${id}.webp`;
  assert(el('#coffeeDetail').innerHTML.includes(asset));assert(fs.existsSync(__dirname+'/../'+asset));checks++;
 }
 run("showDetail('excelso')");assert(el('#coffeeDetail').innerHTML.includes('1,600–1,900 m'));assert(el('#coffeeDetail').innerHTML.includes(language==='ar'?'قصب السكر':'Sugarcane'));checks++;
 run("showDetail('bombe')");assert(!el('#coffeeDetail').innerHTML.includes('undefined'));assert(el('#coffeeDetail').innerHTML.includes('flavour-bombe.webp'));assert(el('#coffeeDetail').innerHTML.includes('Kometa · Ayla Bombe'));run("showDetail('la-guaca')");assert(el('#coffeeDetail').innerHTML.includes('88 Graines'));checks+=2;
 run("cart=[{id:'guji',qty:2,grind:'filter'},{id:'la-guaca',qty:1,grind:'whole'}];renderCart()");const msg=run('orderEnquiry()');assert(msg.includes('× 2'));assert(msg.includes('× 1'));assert.equal(el('#cartCount').textContent,3);checks++;
}
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const css=fs.readFileSync(__dirname+'/../style.css','utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(ids).size,ids.length);
for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]));
for(const m of html.matchAll(/(?:src|href)="((?:assets\/|style\.css|script\.js)[^"]*)"/g))assert(fs.existsSync(__dirname+'/../'+m[1].split('?')[0]));
assert(!/samra|سمراء/i.test(html+css+src),'Legacy SAMRA reference found');
assert(html.includes("<title>Nawa roastery</title>"));
assert(html.includes('instagram.com/nawa_roastery/'),'Missing @nawa_roastery Instagram link');
assert(!html.includes('roastery.ksa'),'Legacy @roastery.ksa handle still present');
assert(css.includes('[data-origin="UG"]'),'Missing Uganda origin accent style');
assert(/hero-bloom\.webp"\s+alt="[^"]+/.test(html),'hero-bloom.webp must have non-empty initial alt');
const allowedExternal=/^https:\/\/(?:wa\.me\/966599721275|www\.instagram\.com\/nawa_roastery\/)/;
for(const m of html.matchAll(/<a\b[^>]*href="(https?:[^"]+)"[^>]*>/g)){assert(allowedExternal.test(m[1]),'Unexpected external link: '+m[1]);assert(m[0].includes('rel="noopener noreferrer"'),'External link missing noopener noreferrer: '+m[0]);}
for(const m of src.matchAll(/https?:\/\/[^`'"\s]+/g))assert(m[0].startsWith('https://wa.me/'),'Unexpected external URL in script.js: '+m[0]);
for(const file of fs.readdirSync(__dirname+'/../assets'))assert((html+css+src).includes('assets/'+file),'Orphaned asset: '+file);
console.log(`PASS: ${checks} bilingual recipe, scaling, copy, source-link, catalogue, finder and order checks; unique IDs, anchors, asset files and brand spelling.`);
