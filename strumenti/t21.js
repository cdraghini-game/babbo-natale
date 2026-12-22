const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
await p.click('[data-np="7"]');for(let i=0;i<8;i++){await p.click('#next');}
await p.waitForTimeout(200);await p.click('#rev');await p.waitForTimeout(500);
await p.selectOption('#asp','2.5');await p.waitForTimeout(100);
const c1=await p.locator('[data-a=clock]').textContent();await p.waitForTimeout(4000);const c2=await p.locator('[data-a=clock]').textContent();
console.log('veloce',c1,c2,await p.$eval('#asp',e=>e.value));
await p.click('#aplay');const c3=await p.locator('[data-a=clock]').textContent();await p.selectOption('#asp','0.5');await p.waitForTimeout(1500);
console.log('pausa+cambio',c3,await p.locator('[data-a=clock]').textContent(),await p.$eval('#aplay',e=>e.textContent));
await p.click('#aplay');await p.waitForTimeout(20000);await p.click('#aplay');
await p.screenshot({path:'v3.png'});
const el=await p.$('#anim');await el.screenshot({path:'v3z.png'});
console.log(errs);await b.close()})();
