const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
await p.click('#next');await p.click('#next');await p.click('#next');
for(let k=0;k<6;k++)await p.click('#pn');
await p.screenshot({path:'n4.png'});
await p.click('#next');await p.screenshot({path:'n5.png'});
// alternate: wrong, right
for(let t=0;t<16;t++){
 const txt=await p.locator('.opt').allTextContents();
 const okIdx=await p.evaluate(()=>{const S=JSON.parse(localStorage.getItem('babbo2-tv'));return S.qi});
 // find correct by trying: click option 0 then check class
 const wrong=t%3===2;
 // we don't know answer: click first, see if ok
 await p.click('.opt >> nth=0');
 const ok=await p.locator('.opt.ko').count()===0;
 if(t===0)await p.screenshot({path:'n6.png'});
 await p.click('#qgo');
 if(ok){ if(await p.locator('[data-pv]').count()){await p.click('[data-pv] >> nth=0');await p.click('#ovx')} else {await p.click('[data-to] >> nth=0');await p.click('[data-ct] >> nth=0');await p.click('#ovx')} }
 else { if(await p.locator('[data-ct]').count()){await p.click('[data-ct] >> nth=0');if(t===1)await p.screenshot({path:'n7.png'});await p.click('#ovx')} }
 if(await p.locator('#ovd').count())await p.click('#ovd');
}
await p.screenshot({path:'n8.png',fullPage:true});
const S=JSON.parse(await p.evaluate(()=>localStorage.getItem('babbo2-tv')));
console.log('open',S.open,'q',S.q.length);
await p.click('#next');await p.click('#next');await p.click('#next');await p.click('#rev');await p.click('#next');await p.click('#zb');await p.click('#next');await p.screenshot({path:'n10.png'});
const q=await b.newPage({viewport:{width:390,height:844}});q.on('pageerror',e=>errs.push(e.message));
await q.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await q.goto('file:///home/user/natale/index.html#p-gesu-'+S.code);await q.waitForTimeout(200);
await q.goto('file:///home/user/natale/index.html#u-'+S.code+'-0123-0s2v');await q.waitForTimeout(300);
await q.screenshot({path:'nk.png',fullPage:true});
await q.click('[data-t="io"]');await q.screenshot({path:'nio.png',fullPage:true});
console.log(errs);await b.close()})();
