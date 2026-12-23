// Base comune delle prove: apre il gioco locale, senza rete (tranne i font se servono).
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const FILE=path.resolve(__dirname,'../index.html'),OUT=process.env.OUT||require('os').tmpdir();
const src=fs.readFileSync(FILE,'utf8');
const K=n=>new Function('return '+src.match(new RegExp('const '+n+' = ([\\s\\S]*?);\\n(?=const|function|/\\*|\\n)'))[1])();
async function apri(b,hash='',fonts=false,vp={width:1280,height:800}){const p=await b.newPage({viewport:vp});p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
 await p.route('**/*',r=>{const u=r.request().url();return u.startsWith('file:')||(fonts&&/fonts\.(googleapis|gstatic)\.com/.test(u))?r.continue():r.abort()});
 await p.goto('file://'+FILE+hash);await p.waitForTimeout(300);return p}
module.exports={chromium,FILE,OUT,src,K,apri,fs,path};
