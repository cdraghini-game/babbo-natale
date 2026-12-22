const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
await p.click('[data-np="6"]');for(let i=0;i<3;i++)await p.click('#next');
for(let k=0;k<6;k++)await p.click('#pn');await p.click('#next');
// giusta: scegli
let shot=0,disc=0,inter=0;
for(let t=0;t<7;t++){
 const opts=await p.locator('.opt').count();
 // find correct via state
 const S=JSON.parse(await p.evaluate(()=>localStorage.getItem('babbo2-tv')));
 await p.click('.opt >> nth=0');const ok=await p.locator('.opt.ko').count()===0;await p.click('#qgo');
 if(ok){ if(!shot){await p.screenshot({path:'v6.png'});shot=1}
   if(await p.locator('#ovi').count()){await p.click('#ovi');await p.click('[data-to] >> nth=0');await p.click('[data-ct] >> nth=0');inter++;if(inter==1)await p.screenshot({path:'v7.png'});await p.click('#ovx')}
   else {await p.click('[data-pv] >> nth=0');await p.click('#ovx')}}
 else {await p.click('[data-ct] >> nth=0');await p.click('#ovx')}
 if(await p.locator('#ovd').count()){disc++;await p.screenshot({path:'v8.png'});await p.click('#ovd')}
}
console.log('disc',disc,'inter',inter);console.log(errs);await b.close()})();
