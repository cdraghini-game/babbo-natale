const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
await p.click('[data-np="7"]');for(let i=0;i<5;i++){await p.click('#next');}
await p.evaluate(()=>{const S=JSON.parse(localStorage.getItem('babbo2-tv'));S.ov={k:"fl",by:"sole",to:"befana",t:"s"};localStorage.setItem('babbo2-tv',JSON.stringify(S))});
await p.reload();await p.waitForTimeout(600);await p.screenshot({path:'v5.png'});
console.log(errs);await b.close()})();
