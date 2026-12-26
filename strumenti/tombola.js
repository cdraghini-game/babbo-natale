// Tombola: controlla le cartelle, poi gioca partite intere con un tabellone e quattro telefoni.  node strumenti/tombola.js [1|2] [vero]
// 1: tutto a posto, segni a mano, foto, ripresa e nuova partita.  2: due servizi giù, segni automatici.  Sono indipendenti: si possono lanciare insieme.  «vero» usa la rete vera
const {chromium,OUT,fs,path}=require('./base.js');const VERO=process.argv.includes('vero'),SOLO=+process.argv[2]||0,src=fs.readFileSync(path.resolve(__dirname,'../tombola/index.html'),'utf8');
const URL0='https://x.github.io/tombola/',A={'access-control-allow-origin':'*'},ko=(c,m)=>{if(!c)throw Error(m)};
(async()=>{const b=await chromium.launch(),errs=[];let msgs={},t=0,giu=[],post=0,maxB=0;
const pag=async(url,vp)=>{const c=await b.newContext({viewport:vp,hasTouch:true,reducedMotion:'reduce'});await c.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith(URL0))return r.fulfill({body:src,contentType:'text/html'});if(/fonts\.g/.test(u))return r.continue();
  const h=u.match(/^https:\/\/(ntfy[^/]*)\/([^/?]+)/);if(!h)return r.abort();if(r.request().method()==='POST'){post++;maxB=Math.max(maxB,Buffer.byteLength(r.request().postData()))}
  if(VERO)return r.continue();if(giu.includes(h[1]))return r.abort();const k=h[0];
  if(r.request().method()==='POST'){(msgs[k]=msgs[k]||[]).push(JSON.stringify({id:'m'+(++t),event:'message',message:r.request().postData()}));return r.fulfill({body:'{}',headers:A})}
  if(u.includes('/json'))return r.fulfill({body:(msgs[k]||[]).join('\n'),headers:A});
  return r.fulfill({body:'retry: 200\n\n'+(msgs[k]||[]).map(x=>'data: '+x+'\n\n').join(''),headers:{...A,'content-type':'text/event-stream'}})});
 const p=await c.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p};
const foto=(p,n)=>p.screenshot({path:OUT+'/t'+SOLO+'-'+n+'.png'});
try{
 const tv=await pag(URL0,{width:1280,height:720});await foto(tv,'home');
 console.log('cartelle',await tv.evaluate(()=>{for(let i=0;i<5000;i++){const s=serie('prova'+i),n=s.flat(2).filter(Boolean).sort((a,b)=>a-b);if(n.length!==90||n.some((x,j)=>x!==j+1))return'numeri '+i;
  for(const c of s){if(c.some(r=>r.filter(Boolean).length!==5))return'righe '+i;for(let k=0;k<9;k++){const q=c.map(r=>r[k]).filter(Boolean);if(!q.length||q.some((x,j)=>j&&x<=q[j-1])||q.some(x=>Math.min(8,Math.floor(x/10))!==k))return'colonne '+i}}}return SMO.length===90?'ok':'smorfia '+SMO.length}));
 await tv.click('[data-a=apri]');const code=await tv.locator('.codice').innerText();
 const nomi=['Zia','Papà','Carola','<b>Dil'],tel=[];
 for(const [i,n] of nomi.entries()){const p=await pag(URL0+'#'+code,{width:i?390:360,height:i?844:640});await p.fill('[name=n]',n);await p.click(`[data-c="${i+1}"]`);if(!i)await foto(p,'entra');await p.click('#fe button:not([data-c])');tel.push(p)}
 for(const p of tel)await p.waitForSelector('text=Ci sei');await tel[1].click('[data-a=cambia]');await tel[1].waitForSelector('text=Ci sei');await foto(tel[1],'attesa');
 await tv.fill('#fio [name=n]','Chiara');await tv.click('#fio button');await tv.waitForSelector('text=5 giocatori');await tv.selectOption('#oq','10');await foto(tv,'sala');
 for(const g of SOLO?[SOLO]:[1,2]){
  if(!VERO)giu=g===2?['ntfy.sh','ntfy.envs.net']:[];
  await tv.click('[data-a=inizia]');for(const p of tel){await p.waitForSelector('.testa');await p.setChecked('#ia',g===2||p!==tel[0])}
  // il telefono e il tabellone devono avere le stesse cartelle
  for(const p of tel){const [id,c]=await p.evaluate(()=>[IO.i,JSON.stringify(cartDi(IO.i))]);ko(c===await tv.evaluate(i=>JSON.stringify(cartDi(i)),id),'cartelle diverse')}
  if(g===1){await tel[0].evaluate(()=>ch.sonda());await tel[0].waitForTimeout(500);await tel[0].locator('.crt button').first().tap();await tel[0].waitForSelector('text=non è ancora uscito')}
  let ritardo=[];
  for(let i=0;i<90&&!await tv.evaluate(()=>finita());i++){const t0=Date.now();await tv.evaluate(()=>{fermo=0});await tv.click('.tav [data-a=estrai]');const n=i+1;
   for(const p of tel)await p.waitForFunction(n=>S.d.length>=n,n);ritardo.push(Date.now()-t0);await tel[0].waitForTimeout(60);
   if(g===1){const u=await tv.evaluate(()=>ultimo()),c=tel[0].locator(`[data-n="${u}"]`);if(await c.count())await c.tap()}
   if(g===1&&i===20){await foto(tv,'tav');await foto(tel[0],'carte');const d=await pag(URL0+'#'+code,{width:390,height:844});await d.fill('[name=n]','Tardi');await d.click('#fe button:not([data-c])');await d.waitForSelector('text=Entri alla prossima');await d.close();
     await tv.setViewportSize({width:844,height:390});await foto(tv,'tav-tel-orizz');ko(await tv.evaluate(()=>[...document.querySelectorAll('.cmd button')].every(x=>x.getBoundingClientRect().bottom<=innerHeight)),'pulsanti tagliati');await tv.setViewportSize({width:390,height:844});await foto(tv,'tav-tel');await tv.click('.barra [data-a=vista]');await foto(tv,'host-carte');await tv.click('[data-a=vista]');await tv.setViewportSize({width:1280,height:720})
     await tel[2].reload();await tel[2].waitForSelector('.testa');await tel[2].waitForTimeout(400);ko(!await tel[2].locator('.ov').count(),'festeggia di nuovo le vincite vecchie')}
   const k=await tv.evaluate(()=>S.v.length),chi=[];for(const p of tel)if(await p.locator('.chiama').count())chi.push(p);
   if(chi.length){if(k===0)await foto(chi[0],'chiama');await Promise.all(chi.map(p=>p.click('.chiama')));await tv.waitForSelector('.ov h2');
    for(const p of chi){await p.waitForFunction(k=>S.v[k]&&S.v[k][1].includes(IO.i),k);await p.click('.ov button')}
    await foto(tv,'vinto-'+k);await tv.click('.ov button')}
   if(await tv.evaluate(()=>finita()))break;
   // chi gioca sul tabellone non chiama: si prova «Vincita a voce»
   if(!chi.length&&await tv.evaluate(()=>!!vince(cartDi(IO.i),S.v.length,new Set(S.d)))){await tv.click('.cmd [data-a=voce]');await tv.click('.ov [data-dai]:has-text("Chiara")');await tv.click('.ov [data-a]')}}
  await foto(tv,'fine');await tel[0].waitForSelector('text=Fine della partita');ritardo.sort((a,b)=>a-b);
  console.log('partita',g,await tv.evaluate(()=>S.d.length+' numeri · '+S.v.map((v,k)=>PRE[k]+' '+v[1].map(nome)+' '+euro(premio(k))).join(' · ')),'· ritardo medio',ritardo[ritardo.length>>1],'ms, massimo',ritardo.at(-1));
  const tot=await tv.evaluate(()=>[0,1,2,3,4].reduce((a,k)=>a+premio(k),0)===piatto());ko(tot,'premi');
  if(g===1){await tv.reload();await tv.click('[data-a=riprendi]');await tv.click('.tav [data-a=nuova]');await tv.waitForSelector('text=6 giocatori');for(const p of tel)await p.waitForSelector('text=Ci sei');
   await tv.locator('.gioc li',{hasText:'Tardi'}).locator('button').click();await tv.waitForSelector('text=5 giocatori')}}
}catch(e){errs.push(e.message)}
console.log('messaggi',post/3,'per servizio, il più lungo',maxB,'byte');console.log('errori',errs);await b.close();process.exit(errs.length?1:0)})();
