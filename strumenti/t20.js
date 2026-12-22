const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:850}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
await p.click('[data-np="7"]');for(let i=0;i<8;i++){await p.click('#next');}
await p.waitForTimeout(300);
const code=JSON.parse(await p.evaluate(()=>localStorage.getItem('babbo2-tv'))).code;
await p.goto('file:///home/user/natale/index.html#r-'+code);await p.waitForTimeout(800);
const txt=await p.evaluate(()=>document.body.innerText);
console.log(txt.includes('Da leggere ad alta voce'),txt.includes('I segreti di tutti'),txt.length);
await p.screenshot({path:'r8.png',fullPage:false});
console.log(errs);await b.close()})();
