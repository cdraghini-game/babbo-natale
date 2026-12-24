// Gioca partite intere in locale: node partita.js [quante] [probabilità di risposta giusta]
const {chromium,K,apri,OUT}=require('./base.js');const QUIZ=K('QUIZ'),R=K('R');
(async()=>{const b=await chromium.launch();const N=+process.argv[2]||4,PC=+process.argv[3]||.6;let max=0;
for(let g=0;g<N;g++){const p=await apri(b);const shot=n=>g?0:p.screenshot({path:`${OUT}/p-${n}.png`,fullPage:true});
 const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('babbo2-tv')));
 await shot('00');await p.click('#ini');await p.click('#next');await p.click('#next');await p.waitForTimeout(g?800:3500);await shot('01');for(let k=0;k<9;k++)await p.click('#next');
 for(let k=0;k<9;k++){if(k===8)await shot('03');await p.click('#next')}await shot('04');await p.click('#next');
 let bad=0,leak=0,aut=0,t=0;const seen=new Set();
 for(;t<120;t++){const S=await st();if(S.phase!==5)throw 'fase '+S.phase;if(S.open.length===10)break;
  const Q=QUIZ[S.qi],r=R[S.turn%7];const txt=await p.locator('#stage').innerText();
  if(!txt.includes(Q.q))throw 'domanda diversa';
  if((Q.w||[]).includes(r)||(Q.only&&!Q.only.includes(r)))bad++;if(seen.has(S.qi))bad+=100;seen.add(S.qi);
  if(!aut&&/referto|autopsia/i.test(txt))leak++;
  if(t===6)await shot('05');
  const ok=Math.random()<PC;await p.click('.opt >> nth='+(ok?Q.a:(Q.a+1)%4));await p.click('#qgo');
  if(ok){const pv=p.locator('.ov [data-pv]'),i=p.locator('#ovi');
   if(await i.count()&&Math.random()<.3){await i.click();await p.click('[data-to] >> nth=0');await p.click('[data-ct] >> nth=0');await p.click('#ovx')}
   else{if(!aut&&t<9)await shot('06');const n=await pv.count();await pv.nth(Math.floor(Math.random()*n)).click();if(aut)await shot('08');await p.click('#ovx');if(await p.locator('#ova').count()){aut++;if((await st()).open.length!==9)throw 'referto troppo presto';await shot('07');await p.click('#ova')}}}
  else if(await p.locator('[data-ct]').count()){await p.click('[data-ct] >> nth=0');await p.click('#ovx')}
  if(await p.locator('#ovd').count())await p.click('#ovd');
  max=Math.max(max,Buffer.byteLength(JSON.stringify(await st())))}
 await shot('09');const S=await st();
 /* prove finite: la TV deve proporre l'accusa o un giro in più */
 await p.waitForSelector('.ov #ovacc');const giri=g%3;for(let k=0;k<giri;k++){if(!await p.locator('#ovpiu').count()){if((await st()).q.length<21)throw 'manca il giro in più';console.log('carte già tutte girate: niente giri in più');break}await p.click('#ovpiu');for(let j=0;j<7;j++){const Z=await st(),q=QUIZ[Z.qi],ok=Math.random()<PC;if(await p.locator('.ov').count())break;
  await p.click('.opt >> nth='+(ok?q.a:(q.a+1)%4));await p.click('#qgo');if(await p.locator('#ovi').count())throw 'prova dopo la fine';if(await p.locator('[data-to]').count())await p.click('[data-to] >> nth=0');if(await p.locator('[data-ct]').count()){await p.click('[data-ct] >> nth=0');await p.click('#ovx')}}
  await p.click('#ovd');await p.waitForSelector('.ov #ovacc');if(!await p.locator('#ovpiu').count()){console.log('carte finite dopo',k+1,'giri in più');break}}
 const ex=(await st()).ex;await p.click('.ov #ovacc');if((await st()).phase!==6)throw 'accusa';await p.click('#prev');await p.click('.ov #ovacc');
 await p.click('#next');await shot('10');await p.click('#next');await p.click('#rev');await p.waitForTimeout(500);await shot('11');await p.click('#next');await p.waitForTimeout(3000);
 await p.click('#next');await p.click('#next');await p.click('#next');await p.waitForSelector('#rit');await p.click('#next');await p.click('#next');await shot('12');await p.click('#next');await shot('13');
 const cl=(await p.locator('.clr').allInnerTexts()).filter(x=>/in più \+/.test(x));if(cl.length!==(ex?1:0)||(ex&&(!/Valerio/.test(cl[0])||!cl[0].includes('in più +'+ex))))throw 'punti dei giri in più '+cl;if((await st()).phase!==10)throw 'niente classifica';console.log('giri in più',ex,cl.join('').replace(/\s+/g,' '));
 console.log(`partita ${g+1}: ${t} turni, prove ${S.open.length}, referto annunciato ${aut}, domande sbagliate di persona ${bad}, anticipi del referto ${leak}, errori`,p.errs);await p.close()}
console.log('stato più grande:',max,'byte (ntfy ne accetta 4096)');await b.close()})();
