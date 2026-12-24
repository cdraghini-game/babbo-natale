// La notte sulla TV: una foto per vignetta, e controllo che stia nello schermo
const {chromium,apri,OUT}=require('./base.js');
(async()=>{const b=await chromium.launch();const p=await apri(b,'',true,{width:+process.argv[2]||1280,height:+process.argv[3]||720});
await p.click('#ini');for(let i=0;i<11;i++){await p.click('#next');if(i===1)await p.waitForTimeout(800)}for(let k=0;k<9;k++)await p.click('#next');for(let i=0;i<4;i++)await p.click('#next');await p.click('#rev');await p.waitForTimeout(300);
let last='',n=0;await p.click('#aplay');const res=[];
for(let e=0.5;e<270;e+=2){const r=await p.evaluate(e=>new Promise(ok=>{const s=JSON.parse(localStorage.getItem('babbo2-tv'));__anim(e);requestAnimationFrame(()=>requestAnimationFrame(()=>ok([document.querySelector('[data-a=pan] figcaption b').textContent,document.querySelector('[data-a=clock]').textContent,document.querySelector('#aplay').getBoundingClientRect().bottom,scrollY])))}),e).catch(x=>{throw x});
 if(r[0]!==last){last=r[0];n++;res.push(r[0]+' | '+r[1]+' | '+Math.round(r[2]))}
 if([0.5,60.5,100.5,180.5,196.5,206.5,210.5].includes(e))await p.screenshot({path:`${OUT}/v-${e}.png`})}
console.log(n,'vignette (ora scritta | orologio | fondo dei pulsanti)\n'+res.join('\n'),p.errs,await p.evaluate(()=>window.__vivaErr||'movimento ok'));await b.close()})();
