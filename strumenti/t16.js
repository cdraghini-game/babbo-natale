const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const errs=[];
const html=fs.readFileSync('/home/user/natale/index.html','utf8');
const msgs={};let t=0,posts=0;
async function setup(ctx){await ctx.route('**/*',async r=>{const u=r.request().url();
 if(u.startsWith('https://x.github.io/'))return r.fulfill({body:html,contentType:'text/html'});
 const m=u.match(/^https:\/\/ntfy\.sh\/([^/?]+)/);
 if(m&&r.request().method()==='POST'){posts++;(msgs[m[1]]=msgs[m[1]]||[]).push({id:'m'+(++t),event:'message',message:r.request().postData()});return r.fulfill({body:'{}',headers:{'access-control-allow-origin':'*'}})}
 if(m&&u.includes('/sse')){const body='retry: 150\n\n'+(msgs[m[1]]||[]).map(x=>'data: '+JSON.stringify(x)+'\n\n').join('');return r.fulfill({body,headers:{'content-type':'text/event-stream','access-control-allow-origin':'*'}})}
 return r.abort();});}
const page=async(vp,url,n)=>{const c=await b.newContext({viewport:vp,deviceScaleFactor:n?2:1});await setup(c);const p=await c.newPage();p.on('pageerror',e=>errs.push(url+' '+e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p};
const tv=await page({width:1280,height:800},'https://x.github.io/b/');await tv.waitForTimeout(600);
const code=await tv.evaluate(()=>JSON.parse(localStorage.getItem('babbo2-tv')).code);
const r=await page({width:390,height:844},'https://x.github.io/b/#r-'+code);await r.waitForTimeout(800);
const W=(ms)=>tv.waitForTimeout(ms||900);
await r.click('#next');await r.waitForTimeout(400);await r.click('#next');await W();
const g=await page({width:390,height:844},'https://x.github.io/b/#g-'+code,1);
const j=await page({width:390,height:844},'https://x.github.io/b/#g-'+code);
await W();await g.screenshot({path:'g0.png'});
await g.click('[data-me="grinch"]');await j.click('[data-me="gesu"]');await W(1200);
console.log('errs',errs,'phase',await tv.locator('.steps i.on').textContent(),'rphase',await r.locator('header h1').textContent());console.log('TV joined:',await tv.locator('.vgi.on').count());await tv.screenshot({path:'g1.png'});
await r.click('#next');await W();for(let k=0;k<6;k++){await r.click('#pn');await r.waitForTimeout(350)}
await W();console.log('TV phase',await tv.locator('.steps i.on').textContent());await tv.screenshot({path:'g2.png'});
await g.waitForTimeout(500);await g.screenshot({path:'g3.png'});
await g.click('[data-fs="gesu"]');await j.click('[data-fs="sole"]');await W(1500);
console.log('TV voted:',await tv.locator('.vgi.on').count());await g.screenshot({path:'g4.png',fullPage:true});
await r.click('#next');await W();
const opts=await r.locator('.opt').allTextContents();const ok=opts.findIndex(x=>x.includes('✓'));
await r.click('.opt >> nth='+ok);await r.click('#qgo');await r.click('[data-pv="0"]');await r.click('#ovx');await W();
await g.waitForTimeout(500);await g.screenshot({path:'g5.png',fullPage:true});
await r.click('#next');await W(1200);
await g.selectOption('#as','gesu');await g.click('#asend');
await j.selectOption('#as','sole');await j.click('#asend');await W(1500);
console.log('TV accusa voted:',await tv.locator('.vgi.on').count());await tv.screenshot({path:'g6.png'});await r.screenshot({path:'g7.png',fullPage:true});
for(let k=0;k<4;k++){await r.click('#next');await r.waitForTimeout(400)}
await W();await tv.screenshot({path:'g8.png'});
console.log(await tv.locator('#stage .muted').allTextContents());
await r.click('[data-rt="s"]');await r.click('#reset');await W(1200);console.log('TV after reset:',await tv.locator('.steps i.on').textContent());await r.click('#next');await r.click('#next');await r.click('#next');for(let k=0;k<6;k++){await r.click('#pn');await r.waitForTimeout(300)}await W(2500);console.log('TV phase',await tv.locator('.steps i.on').textContent(),'voted after reset:',await tv.locator('.vgi.on').count());console.log('posts',posts,'errs',errs);await b.close()})();
