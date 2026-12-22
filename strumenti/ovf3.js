const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>{const u=r.request().url();return (u.startsWith('file:')||/fonts\.(googleapis|gstatic)\.com/.test(u))?r.continue():r.abort()});
await p.goto('file:///home/user/natale/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
await p.click('[data-np="7"]');await p.waitForTimeout(200);
const btn=await p.$$('button');for(const x of btn){const t=await x.textContent();if(/stampa/i.test(t)){await x.click();break}}
await p.waitForTimeout(2500);await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[...document.querySelectorAll('.cf,.pb')].filter(e=>e.scrollHeight>e.clientHeight+1).map(e=>(e.querySelector('.pp')||{}).textContent+' '+((e.querySelector('.k')||{}).textContent)+' '+e.scrollHeight+'/'+e.clientHeight)));
console.log(await p.evaluate(()=>[...document.querySelectorAll('.cfold.tall .cf')].map(e=>{const h=e.clientHeight;e.style.height='auto';e.parentElement.style.height='auto';const n=e.scrollHeight;return e.querySelector('.pp').textContent+' '+n+'/'+h})));
console.log(errs);await b.close()})();
