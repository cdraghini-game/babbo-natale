// TV, regia e telefoni insieme, con un finto ntfy.sh
const {chromium,src,OUT}=require('./base.js');
(async()=>{const b=await chromium.launch(),errs=[],msgs={};let t=0;
const page=async(vp,url)=>{const c=await b.newContext({viewport:vp});
 await c.route('**/*',async r=>{const u=r.request().url();if(u.startsWith('https://x.github.io/'))return r.fulfill({body:src,contentType:'text/html'});
  const h=u.match(/^https:\/\/ntfy[^/]*\/([^/?]+)/),m=h&&[0,h[0]];
  if(m&&r.request().method()==='POST'){(msgs[m[1]]=msgs[m[1]]||[]).push({id:'m'+(++t),event:'message',message:r.request().postData()});return r.fulfill({body:'{}',headers:{'access-control-allow-origin':'*'}})}
  if(m&&u.includes('/json'))return r.fulfill({body:(msgs[m[1]]||[]).map(x=>JSON.stringify(x)).join('\n'),headers:{'access-control-allow-origin':'*'}});
  if(m&&u.includes('/sse'))return r.fulfill({body:'retry: 150\n\n'+(msgs[m[1]]||[]).map(x=>'data: '+JSON.stringify(x)+'\n\n').join(''),headers:{'content-type':'text/event-stream','access-control-allow-origin':'*'}});
  return r.abort()});
 const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p};
const ph={width:390,height:844},U='https://x.github.io/b/';const tv=await page({width:1280,height:800},U);await tv.waitForTimeout(600);
const W=ms=>tv.waitForTimeout(ms||1100),fase=()=>tv.locator('.steps i.on').textContent();
const code=await tv.evaluate(()=>JSON.parse(localStorage.getItem('babbo2-tv')).code);
const r=await page(ph,U+'#r-'+code);await W();await r.click('#next');await W(700);if(!await tv.locator('#tyw').count())throw 'niente macchina da scrivere';await r.click('#next');await W(400);await r.click('#next');await W(1100);console.log('scheda delle regole sulla TV:',await tv.locator('.reg h1').innerText());for(let k=0;k<6;k++)await r.click('#next');await W(600);
const RR=['befana','sole','zia','elfo','grinch','krampus','gesu'],g={};
for(const k of RR){g[k]=await page(ph,U+'#g-'+code);await g[k].waitForSelector(`[data-me=${k}]`);await g[k].click(`[data-me=${k}]`)}
await W(2000);console.log('collegati',await tv.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('babbo2-tv')).joined).length),'/ 7');
await r.click('#next');await W(400);for(let k=0;k<9;k++){await r.click('#next');await W(350)}await W();console.log('fase',await fase());
for(const k of RR)await g[k].click(`[data-fs=${k==='gesu'?'sole':k==='elfo'?'gesu':'gesu'}]`);await W(2000);
console.log('primo sospetto',await tv.locator('.vgi.on').count(),'/ 7');await r.click('#next');await W();
const tx=await g.gesu.locator('body').innerText();console.log('telefono durante le domande:',JSON.stringify(tx.trim()),/assassino|vino/i.test(tx)?'SVELA!':'non svela niente');
const o=await r.locator('.opt').allTextContents();await r.click('.opt >> nth='+o.findIndex(x=>x.includes('✓')));await r.click('#qgo');await r.click('.ov [data-pv="8"]');await W();
console.log('TV mostra',await tv.locator('.ov h2').textContent());await r.click('#ovx');await W();
await r.click('#next');await W(1300);for(const k of RR){await g[k].selectOption('#as',k==='sole'?'zia':'gesu');await g[k].selectOption('#ad','c');await g[k].click('#asend')}
await W(2000);console.log('accuse',await tv.locator('.vgi.on').count(),'/ 7');
await r.click('#next');await W(500);await r.click('#next');await W(500);await r.click('#rev');await W(1500);
await r.screenshot({path:OUT+'/d-regia.png'});await r.click('#aplay');await W();console.log('pausa sulla TV:',await tv.locator('#aplay').textContent());
for(let i=0;i<16&&!await tv.locator('#clt').count();i++){await r.click('#next');await W(500)}await tv.locator('.clr').first().waitFor();await W();console.log('classifica:',(await tv.locator('#stage .row').allInnerTexts()).map(x=>x.replace(/\s+/g,' ')));
await r.click('[data-rt="x"]');await r.screenshot({path:OUT+'/d-soluzione.png'});await r.click('[data-rt="s"]');await r.click('#reset');await W();console.log('dopo «Ricomincia»:',await fase(),'errori',errs);await b.close()})();
