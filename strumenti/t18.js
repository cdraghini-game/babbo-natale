const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
await p.click('[data-np="7"]');
await p.click('#next');await p.click('#next');await p.click('#next');
for(let k=0;k<7;k++)await p.click('#pn');
await p.click('#next');
for(let t=0;t<60;t++){
 const S0=JSON.parse(await p.evaluate(()=>localStorage.getItem('babbo2-tv')));if(S0.open.length>=9)break;
 if(!(await p.locator('.opt').count()))break;
 // try options until one is right: click each is not possible; click first
 await p.click('.opt >> nth=0');
 const ok=await p.locator('.opt.ko').count()===0;
 await p.click('#qgo');
 if(ok){ if(await p.locator('[data-pv]').count()){const pv=await p.locator('[data-pv]').evaluateAll(a=>a.map(x=>x.dataset.pv));console.log('offered',pv.join(','));await p.click('[data-pv] >> nth=0');await p.click('#ovx')} else {await p.click('[data-to] >> nth=0');await p.click('[data-ct] >> nth=0');await p.click('#ovx')} }
 else { if(await p.locator('[data-ct]').count()){await p.click('[data-ct] >> nth=0');await p.click('#ovx')} }
 if(await p.locator('#ova').count())await p.click('#ova');if(await p.locator('#ovd').count())await p.click('#ovd');
}
const S=JSON.parse(await p.evaluate(()=>localStorage.getItem('babbo2-tv')));
console.log('open',S.open,'markers',await p.locator('svg.plan text').count());
await p.screenshot({path:'z9.png'});
console.log(errs);await b.close()})();
