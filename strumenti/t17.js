const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
await p.click('[data-np="7"]');await p.screenshot({path:'z0.png'});
await p.click('#next');console.log((await p.locator('.lead').first().textContent()).slice(0,140));
await p.click('#next');await p.click('#next');
let n=0;while(await p.locator('#pn').count()){await p.click('#pn');n++}
console.log('presentations',n,await p.locator('.steps i.on').textContent());
await p.click('#next');
const who=[];for(let t=0;t<8;t++){who.push((await p.locator('#stage h2').first().textContent()).replace('Tocca a ',''));await p.click('.opt >> nth=0');await p.click('#qnext');if(await p.locator('#ovd').count())await p.click('#ovd');}
console.log(who.join(','));
await p.goto('file:///home/user/natale/index.html#stampa');await p.waitForTimeout(300);console.log('pages',await p.locator('.sheet').count());
console.log(errs);await b.close()})();
