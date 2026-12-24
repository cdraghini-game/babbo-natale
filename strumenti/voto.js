// Il voto dal telefono, anche quando qualcosa non va: servizi giù, ascolto bloccato, TV riaperta sulla schermata del voto.  node voto.js [vero] → «vero» usa la rete vera
const {chromium,src,OUT}=require('./base.js');const VERO=process.argv[2]==='vero';
(async()=>{const b=await chromium.launch(),errs=[];
const giro=async(nome,o)=>{const msgs={};let t=0;const pag=async(tv,url)=>{const c=await b.newContext({viewport:tv?{width:1280,height:720}:{width:390,height:844}});
  await c.route('**/*',async r=>{const u=r.request().url();if(u.startsWith('https://x.github.io/'))return r.fulfill({body:src,contentType:'text/html'});const h=u.match(/^https:\/\/(ntfy[^/]*)\/([^/?]+)/);if(!h)return r.abort();
   if(VERO)return r.continue();if((o.giu||[]).includes(h[1]))return r.fulfill({status:403,body:'{}',headers:{'access-control-allow-origin':'*'}});const k=h[0],A={'access-control-allow-origin':'*'};
   if(r.request().method()==='POST'){if(tv&&o.tvMuta)return r.abort();(msgs[k]=msgs[k]||[]).push(JSON.stringify({id:'m'+(++t),event:'message',message:r.request().postData()}));return r.fulfill({body:'{}',headers:A})}
   if(u.includes('/json'))return r.fulfill({body:(msgs[k]||[]).join('\n'),headers:A});
   if(o.noSse)return r.abort();return r.fulfill({body:'retry: 200\n\n'+(msgs[k]||[]).map(x=>'data: '+x+'\n\n').join(''),headers:{...A,'content-type':'text/event-stream'}})});
  const p=await c.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>errs.push(nome+' '+e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p};
 const tv=await pag(true,'https://x.github.io/b/');await tv.waitForTimeout(500);
 const fase=async n=>{await tv.evaluate(n=>{const s=JSON.parse(localStorage.getItem('babbo2-tv'));s.phase=n;s.ts=Date.now();localStorage.setItem('babbo2-tv',JSON.stringify(s))},n);await tv.reload();await tv.waitForSelector('#qrg [title],#qrg img');return tv.locator('#qrg').getAttribute('title')};
 let q=await fase(4);const p=await pag(false,q);await p.click('[data-me=zia]');
 if(o.tutto){await p.click('[data-fs=gesu]');await p.waitForSelector('text=Il voto non è partito');console.log('ok  ',nome,'→',(await p.locator('section p').last().innerText()));await p.screenshot({path:OUT+'/v-ko.png'});await tv.waitForTimeout(22000);if(await tv.locator('#net').isHidden())throw nome+': manca avviso TV';await tv.screenshot({path:OUT+'/v-net.png'});return}
 let t0=Date.now();await p.click('[data-fs=gesu]');await tv.waitForSelector('.vgi.on');const a=Date.now()-t0;await p.waitForSelector('text=Il tuo primo sospetto');await p.screenshot({path:OUT+'/v-ok.png'});await p.click('#rimanda');
 q=await fase(6);if(o.stesso){await p.waitForSelector('#asend')}else await p.goto(q);await p.selectOption('#as','gesu');await p.selectOption('#ad','c');t0=Date.now();await p.click('#asend');await tv.waitForSelector('.vgi.on');
 const S=await tv.evaluate(()=>JSON.parse(localStorage.getItem('babbo2-tv')));if(S.first.zia!=='gesu'||S.votes.zia.s!=='gesu'||S.votes.zia.d!=='c')throw nome+' '+JSON.stringify([S.first,S.votes]);await p.waitForSelector('text=La tua accusa');
 console.log('ok  ',nome,'→ sospetto in',a,'ms, accusa in',Date.now()-t0,'ms')};
const N=['ntfy.sh','ntfy.envs.net','ntfy.adminforge.de'];
const prove=VERO?[['rete vera, con il QR',{}],['rete vera, stesso telefono senza inquadrare di nuovo',{stesso:true}]]:[['tutto a posto',{stesso:true}],['ntfy.sh giù',{giu:[N[0]],stesso:true}],['due servizi giù',{giu:N.slice(0,2)}],['la TV non riesce a mandare lo stato',{tvMuta:true}],['ascolto continuo bloccato',{noSse:true}],['niente funziona',{giu:N,tutto:true}]];
await Promise.all(prove.map(x=>giro(...x).catch(e=>errs.push(x[0]+': '+(e.message||e)))));console.log('errori',errs);await b.close()})();
