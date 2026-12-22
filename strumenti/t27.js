const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
const NP=+process.argv[2]||7;
await p.click(`[data-np="${NP}"]`);for(let i=0;i<3;i++)await p.click('#next');for(let k=0;k<NP;k++)await p.click('#pn');await p.click('#next');
const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('babbo2-tv')));
let s1=0,aut=0,autPick=0,leak=0;
for(let t=0;t<80;t++){
 const S=await st();if(S.open.includes(7))break;
 const txt=await p.locator('#stage').innerText();if(/referto|autopsia/i.test(txt)&&!S.open.includes(7)&&!aut)leak++;
 for(const k of [0,1,2,3]){await p.click('.opt >> nth='+k);if(await p.locator('.opt.ko').count()===0)break;
   // wrong: we can't re-answer; handle as wrong turn
   break}
 const ok=await p.locator('.opt.ko').count()===0;await p.click('#qgo');
 if(ok){ if(await p.locator('[data-pv]').count()){ if(!s1){await p.screenshot({path:'v9.png'});s1=1}
     const ov=await p.locator('.ov').innerText(); if(/referto/i.test(ov)){autPick++;await p.screenshot({path:'v11.png'})}
     await p.click('.ov [data-pv] >> nth=0');await p.click('#ovx');
     if(await p.locator('#ova').count()){aut++;await p.screenshot({path:'v10.png'});await p.click('#ova')} }
   else {await p.click('[data-to] >> nth=0');await p.click('[data-ct] >> nth=0');await p.click('#ovx')}}
 else { if(await p.locator('[data-ct]').count()){await p.click('[data-ct] >> nth=0');await p.click('#ovx')}}
 if(await p.locator('#ovd').count())await p.click('#ovd');
}
const S=await st();console.log('open',S.open,'aut',aut,'autPick',autPick,'leak',leak,errs);await p.screenshot({path:'v12.png'});await b.close()})();
