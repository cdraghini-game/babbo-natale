// Controlla che i suoni dei momenti importanti partano una volta sola e al momento giusto, e la comparsa della classifica
const {chromium,apri,K,OUT}=require('./base.js');const Q=K('QUIZ'),R=K('R');
(async()=>{const b=await chromium.launch();const errs=[];
const metti=async(p,f)=>{await p.evaluate(f=>{const s=JSON.parse(localStorage.getItem('babbo2-tv'));new Function('s',f)(s);localStorage.setItem('babbo2-tv',JSON.stringify(s))},f);await p.reload();await p.evaluate(()=>{window.__suoni=[]});await p.mouse.click(4,400)};
const suoni=p=>p.evaluate(()=>{const x=window.__suoni.filter((y,i,a)=>y!=='rullo'||a[i-1]!=='rullo');window.__suoni=[];return x.join(' ')});
const uguale=(n,a,b)=>{console.log(a===b?'ok  ':'ERRORE',n,'→',a||'(silenzio)');if(a!==b)errs.push(n+': atteso '+b)};
const st=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('babbo2-tv')));
const domande=async()=>{const p=await apri(b);await p.click('#ini');await metti(p,'s.phase=5;s.turn=0;s.ans=null');const a=Q[(await st(p)).qi].a;
 await p.click(`.opt >> nth=${a}`);await p.waitForTimeout(200);uguale('risposta giusta',await suoni(p),'giusto');
 await p.click('#qundo');await p.waitForTimeout(200);uguale('annulla',await suoni(p),'');
 await p.click(`.opt >> nth=${(a+1)%4}`);await p.waitForTimeout(200);uguale('risposta sbagliata',await suoni(p),'sbagliato');
 await p.click('#qgo');await p.waitForTimeout(200);uguale('scelta della carta',await suoni(p),'');
 await metti(p,'s.ov={k:"disc"};s.timer=Date.now()+3500');await p.waitForTimeout(1200);uguale('durante la discussione',await suoni(p),'');await p.click('#ovm');await p.waitForTimeout(3500);uguale('fine tempo, con «Missione indovinata?» aperta',await suoni(p),'tempo');
 await metti(p,'s.ov={k:"disc"};s.timer=Date.now()+2500');await p.click('#ovd');await p.waitForTimeout(3500);uguale('discussione chiusa prima',await suoni(p),'');
 await metti(p,'s.ov={k:"disc"};s.timer=Date.now()-60000');await p.waitForTimeout(900);uguale('pagina riaperta a tempo già scaduto',await suoni(p),'');errs.push(...p.errs)};
const voti=async()=>{const p=await apri(b);await p.click('#ini');await metti(p,'s.phase=6;s.votes={}');await p.click('#vm');for(let i=0;i<7;i++){if(i===6)uguale('sei voti',await suoni(p),'');await p.selectOption(`[data-v=${R[i]}][data-f=s]`,'gesu')}
 await p.waitForTimeout(200);uguale('settimo voto',await suoni(p),'voti');await p.selectOption(`[data-v=${R[0]}][data-f=s]`,'zia');await p.waitForTimeout(200);uguale('voto corretto a mano',await suoni(p),'');errs.push(...p.errs)};
const classifica=async(nome,prep,fine,foto)=>{const p=await apri(b,'',true,{width:1280,height:720});await p.click('#ini');await metti(p,'s.phase=9;s.votes={};s.first={};s.obj={};s.mis=[];s.q=[];s.qok={};'+prep);
 for(let i=0;i<12&&(await st(p)).phase!==10;i++){await p.click('#next');await p.waitForTimeout(250)}
 await p.waitForSelector('#clt');await suoni(p);const vis=()=>p.evaluate(()=>[...document.querySelectorAll('.clr')].map(x=>+getComputedStyle(x).opacity>.5?1:0).join(''));let prima='',tit=[];const t0=Date.now();
 while(Date.now()-t0<22000){const v=await vis(),h=await p.locator('#clt').innerText();if(v+h!==prima){prima=v+h;tit.push(((Date.now()-t0)/1000).toFixed(1)+' '+v+' '+h);if(foto&&/\?$/.test(h))await p.screenshot({path:OUT+'/s-rullo.png'})}if(/vinto|Pareggio/.test(h)&&v==='1111111')break;await p.waitForTimeout(60)}
 console.log(nome+':\n  '+tit.join('\n  '));if(!tit.at(-1).includes(fine))errs.push(nome+' '+tit.at(-1));const s=await suoni(p);console.log('  suoni:',s);if((s.match(/vince/g)||[]).length!==1)errs.push(nome+' fanfara');
 if(foto){await p.waitForTimeout(5500);await p.screenshot({path:OUT+'/s-fine.png'});
  /* rifatta e saltata con un tocco */await p.click('#prev');await p.waitForTimeout(200);await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('babbo2-tv'));s.phase=10;localStorage.setItem('babbo2-tv',JSON.stringify(s))});await p.reload();await p.evaluate(()=>{window.__suoni=[]});await p.waitForTimeout(800);await p.click('.fin');await p.waitForTimeout(1700);uguale('toccata: tutto subito',await vis()+' '+(/vinto/.test(await p.locator('#clt').innerText())),'1111111 true');const z=await suoni(p);if(!z.endsWith('vince'))errs.push('salta '+z)}
 errs.push(...p.errs)};
await Promise.all([domande(),voti(),classifica('un vincitore','s.qok={befana:1,sole:2,zia:3,elfo:4,grinch:5,krampus:6,gesu:0};s.votes={befana:{s:"gesu"},sole:{s:"gesu"},zia:{s:"gesu"},elfo:{s:"gesu"},grinch:{s:"gesu"},krampus:{s:"gesu"}}','Ha vinto Dil',true),classifica('pari in testa','s.qok={befana:9,sole:9,zia:9,elfo:1};for(const r of ["befana","sole","zia","elfo","grinch","krampus"])s.votes[r]={s:"gesu"}','Pareggio')]);
console.log('errori',errs);await b.close()})();
