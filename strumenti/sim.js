const {chromium}=require('playwright');
const src=require('fs').readFileSync('/home/user/natale/index.html','utf8');const QUIZ=eval(src.match(/const QUIZ = (\[[\s\S]*?\n\]);/)[1]);
(async()=>{const b=await chromium.launch();const NP=+process.argv[2],PC=+process.argv[3];const res=[];
for(let run=0;run<4;run++){const p=await b.newPage({viewport:{width:1280,height:800}});
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file:///home/user/natale/index.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(200);
await p.click(`[data-np="${NP}"]`);for(let i=0;i<3;i++)await p.click('#next');for(let k=0;k<NP;k++)await p.click('#pn');await p.click('#next');
const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('babbo2-tv')));
let tProve=0,tAll=0;
for(let t=0;t<70;t++){const S=await st();const NPV=NP===7?9:8;
 if(!tProve&&S.open.length>=NPV)tProve=t;
 if(S.q.length>=NP*3&&S.open.length>=NPV){tAll=t;break}
 const Q=QUIZ[S.qi%QUIZ.length];const ok=Math.random()<PC;const k=ok?Q.a:(Q.a+1)%4;
 await p.click('.opt >> nth='+k);await p.click('#qgo');
 if(ok){ if(await p.locator('.ov [data-pv]').count()){await p.click('.ov [data-pv] >> nth=0');await p.click('#ovx');if(await p.locator('#ova').count())await p.click('#ova')}
   else if(await p.locator('[data-to]').count()){await p.click('[data-to] >> nth=0');await p.click('[data-ct] >> nth=0');await p.click('#ovx')} }
 else { if(await p.locator('[data-ct]').count()){await p.click('[data-ct] >> nth=0');await p.click('#ovx')} }
 if(await p.locator('#ovd').count())await p.click('#ovd');}
res.push([tProve,tAll]);await p.close()}
console.log(NP,'giocatori, risposte giuste',PC*100+'%: turni per aprire tutte le prove / per girare tutte le carte',JSON.stringify(res));await b.close()})();
