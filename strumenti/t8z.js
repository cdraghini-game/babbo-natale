const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.route('**/*',r=>{const u=r.request().url();return (u.startsWith('file:')||/fonts\.(googleapis|gstatic)\.com/.test(u))?r.continue():r.abort()});
await p.goto('file:///home/user/natale/index.html#stampa');await p.waitForTimeout(2500);await p.evaluate(()=>document.fonts.ready);
await p.click('#zz');await p.waitForTimeout(1500);await p.evaluate(()=>document.fonts.ready);await p.emulateMedia({media:'print'});await p.pdf({path:'/home/user/natale/schede-personaggi-con-zia.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});await b.close()})();
