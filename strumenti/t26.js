const {chromium}=require('playwright');const src=require('fs').readFileSync('/home/user/natale/index.html','utf8');const QUIZ=eval(src.match(/const QUIZ = (\[[\s\S]*?\n\]);/)[1]);const RR=['befana','sole','zia','elfo','grinch','krampus','gesu'];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
await p.click('[data-np="7"]');for(let i=0;i<3;i++)await p.click('#next');for(let k=0;k<7;k++)await p.click('#pn');await p.click('#next');
let bad=0,seen=new Set();
for(let t=0;t<40;t++){const r=await p.evaluate(()=>{const S=JSON.parse(localStorage.getItem('babbo2-tv'));return [S.turn,S.qi]});
 const h=(await p.locator('#stage h2').first().textContent());const q=await p.locator('#stage').innerText();
 const Q=QUIZ[r[1]%QUIZ.length];const info={w:Q.w||[],r:RR[r[0]%7],qi:r[1]};if(!q.includes(Q.q.slice(0,30)))console.log('mismatch');
 if(info.w.includes(info.r))bad++;seen.add(info.qi);
 await p.click('.opt >> nth=0');await p.click('#qnext');if(await p.locator('#ovd').count())await p.click('#ovd');}
console.log('bad',bad,'distinct',seen.size,errs);await b.close()})();
