// Controlla che le carte non escano dai bordi (devono uscire solo liste vuote) e genera stampa/da-stampare.pdf
const {chromium,apri,path}=require('./base.js');
(async()=>{const b=await chromium.launch();const p=await apri(b,'#stampa',true);await p.waitForTimeout(2500);await p.evaluate(()=>document.fonts.ready);
await p.emulateMedia({media:'print'});await p.waitForTimeout(300);
console.log('carte che escono:',await p.evaluate(()=>[...document.querySelectorAll('.cf,.pb')].filter(e=>e.scrollHeight>e.clientHeight+1).map(e=>e.querySelector('.pp').textContent+' '+(e.querySelector('.k')||{}).textContent+' '+e.scrollHeight+'/'+e.clientHeight)));
console.log('fogli che escono:',await p.evaluate(()=>[...document.querySelectorAll('.sheet')].map((e,i)=>[i+1,e.scrollHeight,e.clientHeight]).filter(x=>x[1]>x[2]+1)));
console.log('fogli:',await p.locator('.sheet').count(),'errori',p.errs);
await p.pdf({path:path.resolve(__dirname,'../stampa/da-stampare.pdf'),format:'A4',printBackground:true,preferCSSPageSize:true});
/* solo i due fogli con gli orari, da aggiungere a chi ha già stampato il resto */
await p.addStyleTag({content:'.sheet:not(.ore):not(.orem){display:none!important}.sheet.orem{break-after:auto!important}'});await p.pdf({path:path.resolve(__dirname,'../stampa/orari-della-sera.pdf'),format:'A4',printBackground:true,preferCSSPageSize:true});await b.close()})();
