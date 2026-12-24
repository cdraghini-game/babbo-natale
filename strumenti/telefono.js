// Un telefono solo, in orizzontale, proiettato con AirPlay: niente regia, 7 telefoni che votano, finto ntfy.sh. Conta i messaggi (ntfy.sh: 250 al giorno)
const {chromium,src,OUT,K}=require('./base.js');const QUIZ=K('QUIZ');
(async()=>{const b=await chromium.launch(),errs=[],msgs={};let t=0;
const page=async(o,url)=>{const c=await b.newContext(o);
 await c.route('**/*',async r=>{const u=r.request().url();if(u.startsWith('https://x.github.io/'))return r.fulfill({body:src,contentType:'text/html'});
  if(/fonts\.(googleapis|gstatic)\.com/.test(u))return r.continue();
  const h=u.match(/^https:\/\/ntfy[^/]*\/([^/?]+)/),m=h&&[0,h[0]];
  if(m&&r.request().method()==='POST'){(msgs[m[1]]=msgs[m[1]]||[]).push({id:'m'+(++t),event:'message',message:r.request().postData()});return r.fulfill({body:'{}',headers:{'access-control-allow-origin':'*'}})}
  if(m&&u.includes('/json'))return r.fulfill({body:(msgs[m[1]]||[]).map(x=>JSON.stringify(x)).join('\n'),headers:{'access-control-allow-origin':'*'}});
  if(m&&u.includes('/sse'))return r.fulfill({body:'retry: 150\n\n'+(msgs[m[1]]||[]).map(x=>'data: '+JSON.stringify(x)+'\n\n').join(''),headers:{'content-type':'text/event-stream','access-control-allow-origin':'*'}});
  return r.abort()});
 const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p};
const mob={isMobile:true,hasTouch:true,deviceScaleFactor:2},U='https://x.github.io/b/';
const tv=await page({...mob,viewport:{width:750,height:340},screen:{width:390,height:844}},U);
const W=ms=>tv.waitForTimeout(ms||700),st=()=>tv.evaluate(()=>JSON.parse(localStorage.getItem('babbo2-tv')));
const alti=[];const shot=async n=>{const h=await tv.evaluate(()=>{const o=document.querySelector('.ov');return [innerWidth,innerHeight,o?o.scrollHeight:document.documentElement.scrollHeight]});alti.push(n+' '+h.join('/'));await tv.screenshot({path:`${OUT}/a-${n}.png`})};
const tap=async q=>{await tv.locator(q).first().tap()};
await W();await shot('00');if(/babbo|ucciso|delitto|gioco/i.test(await tv.locator('body').innerText()))throw 'la prima schermata svela qualcosa';const code=(await st()).code;await tap('#ini');await W(9000);await shot('ty');const lett=async()=>(await tv.locator('#tya').textContent()).length,l1=await lett();await W();console.log('macchina da scrivere: lettere',l1,'poi',await lett());await tap('#next');if((await st()).phase!==1)throw 'Avanti salta il testo';await W(1500);if(!await tv.locator('#tyw.fine').count())throw 'non aspetta';await shot('ty1');await tap('#tyw');for(const x of ['a','b','c']){await W(330);await shot('ty2'+x)}await W(3000);await shot('01');await tap('#next');for(let k=0;k<8;k++){if((await st()).phase!==2)throw 'regole';await W(k?1300:2700);await shot('r'+k);await tap('#next')}if((await st()).phase!==3)throw 'fase';
for(let k=0;k<9;k++){if((await st()).phase!==3)throw 'presentazioni';await shot('03'+k);await tap('#next')}if((await st()).phase!==4)throw 'fine presentazioni';
const RR=['befana','sole','zia','elfo','grinch','krampus','gesu'],g={};
await Promise.all(RR.map(async k=>{g[k]=await page({...mob,viewport:{width:390,height:844}},U+'#g-'+code);await g[k].tap(`[data-me=${k}]`)}));
await W(1500);console.log('collegati',Object.keys((await st()).joined).length,'/ 7');
for(const k of RR)await g[k].tap(`[data-fs=${k==='gesu'?'sole':'gesu'}]`);await W(1500);console.log('primo sospetto',await tv.locator('.vgi.on').count(),'/ 7');await shot('04');await tap('#next');
let n=0,fam={},op={},sec={},mis=0;for(;n<60;n++){const S=await st();if(S.open.length===10)break;const Q=QUIZ[S.qi],r=RR[S.turn%7],ok=n%4!==1;
 if(n===0)await shot('05');
 if(n===2){await tap(`.opt >> nth=${Q.a}`);await tap('#qundo');if((await st()).ans!==null)throw 'annulla';}
 await tap(`.opt >> nth=${ok?Q.a:(Q.a+1)%4}`);if(n===0)await shot('06');await tap('#qgo');
 if(ok){if(/Famiglia|Animali/.test(Q.c))fam[r]=(fam[r]||0)+1;
  if(n%5===3&&await tv.locator('#ovi').count()){await tap('#ovi');await tap('[data-to]');await tap('[data-ct]');sec[r]=(sec[r]||0)+1;await shot('08');await tap('#ovx')}
  else{if(n===0)await shot('07');await tap('.ov button[data-pv]');op[r]=(op[r]||0)+1;await shot('p'+(await st()).ov.i);await tap('#ovx');if(await tv.locator('#ova').count()){await shot('09');await tap('#ova')}}}
 else if(await tv.locator('[data-ct]').count()){await tap('[data-ct]');await tap('#ovx')}
 if(await tv.locator('#ovd').count()){if(!mis++){await shot('10');await tap('#ovm');await tap('[data-mb=zia]');await tap('[data-mt=sole]');await tap('[data-mi="1"]');await shot('11');await tap('#ovmx');sec.zia=(sec.zia||0)+1;}await tap('#ovd')}}
await tv.locator('.ov #ovacc').waitFor();await shot('11a');await tap('#ovpiu');await shot('11b');if((await st()).ex!==1)throw 'giro in più';await tap('#qfin');if((await st()).ex!==0)throw 'annulla giro';await tap('.ov #ovacc');await W(900);for(const k of RR){await g[k].selectOption('#as',k==='sole'?'zia':'gesu');await g[k].selectOption('#ad',k==='zia'?'d':'c');if(k==='zia')await g[k].screenshot({path:OUT+'/a-voto.png'});await g[k].tap('#asend')}
await W(1500);console.log('accuse',await tv.locator('.vgi.on').count(),'/ 7');await shot('12');await tap('#vm');if(await tv.locator('[data-f=d]').count()!==7)throw 'a mano';await tap('#next');
await shot('13');if(!await tv.locator('[data-o=sole][data-i="1"]').isDisabled())throw 'missione scoperta ancora valida';await tap('[data-o=zia]');await tap('#next');await tap('#rev');await W();await shot('14');if(/È stato/.test(await tv.locator('#stage').innerText()))throw 'svela troppo presto';for(const [q,n] of [['redini','14r'],['compleanno','14c']]){if(!await tv.evaluate(async q=>{for(let e=0;e<270;e+=1){__anim(e);if(document.querySelector('[data-a=pan] figcaption').textContent.includes(q)){__anim(e+5);return true}}return false},q))throw 'didascalia '+q;await shot(n)}await tap('#next');await W(3600);if(!/È stato Gesù/.test(await tv.locator('#stage').innerText()))throw 'non svela';await shot('14b');await tap('#next');await W(900);await shot('z0');await tap('#next');await W(700);await shot('z1');await tap('#tyw');await W(1300);if(!await tv.locator('#rit').count())throw 'scena';for(const e of [3,6,9,10.6,13.7,16.8,19.5,23.9,27.5,30.8,34,37]){await tv.evaluate(e=>__rit(e),e);await shot('z'+e)}await tap('#rivedi');await W(1500);await tap('#next');if((await st()).phase!==9)throw 'Avanti salta la scena';await W(400);await tap('#next');if((await st()).phase!==9||await tv.locator('.film').isHidden())throw 'titoli di coda';await W(200);await shot('15');await tap('#next');if((await st()).phase!==10)throw 'classifica';await W(9200);await shot('16a');await W(9500);if(!/non si vince niente/.test(await tv.locator('.nvb').innerText()))throw 'battuta';await W(200);await shot('16');
console.log((await tv.locator('.fin').innerText()).replace(/\s*\n\s*/g,' | '));console.log('attesi: famiglia',fam,'prove',op,'segreti',sec);
console.log('domande',n,'· messaggi mandati',Object.values(msgs).flat().length,'(massimo 250 al giorno)');
await tap('#rst');await W(1800);const Z=await st();console.log('dopo «Azzera tutto»: fase',Z.phase,'prove',Z.open.length);console.log('telefoni ricollegati da soli',Object.keys((await st()).joined).length,'/ 7');
console.log('larghezza/altezza/contenuto:',alti.join(' · '));console.log('errori',errs);await b.close()})();
