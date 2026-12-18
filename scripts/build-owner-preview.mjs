/* Owner-private public-sample preview only; never the production publisher. */
import {BRAND_HEADER,BRAND_FOOTER,BRAND_CSS,BRAND_CONTROL_HEAD} from '../ui/product-shell.mjs';
import {cp,mkdir,readFile,writeFile,rm,stat} from 'node:fs/promises';
const out=new URL(process.argv.includes('--sites')?'../dist/':'../dist-preview/',import.meta.url),root=new URL('../',import.meta.url);
let exists=true;try{await stat(out);}catch(e){if(e.code!=='ENOENT')throw e;exists=false;}if(exists){await readFile(new URL('.bible-owner-preview',out));await rm(out,{recursive:true});}
await mkdir(out,{recursive:true});await writeFile(new URL('.bible-owner-preview',out),'Generated owner-private public-sample preview only\n');
await cp(new URL('studio/',root),new URL('studio-assets/',out),{recursive:true});
await cp(new URL('reader-copilot.js',root),new URL('studio-assets/reader-copilot.js',out));
const html=await readFile(new URL('studio/index.html',root),'utf8');
await writeFile(new URL('index.html',out),html.replace('<!-- HB_HEADER -->',BRAND_HEADER).replace('<!-- HB_FOOTER -->',BRAND_FOOTER).replace('</head>',BRAND_CONTROL_HEAD+'<style>'+BRAND_CSS+'</style></head>'));
for(const path of ['studio/index.html','sign-in/index.html','register/index.html','reader/source-rights.html']){
 const target=new URL(path,out);await mkdir(new URL('./',target),{recursive:true});
 const route=path.startsWith('reader/')?'/reader/source-rights.html':'/'+path.split('/')[0];
 await writeFile(target,'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AdigunBible existing reader access</title><style>body{max-width:42rem;margin:12vh auto;padding:24px;background:#071724;color:#edf7ff;font:18px/1.6 system-ui}a{color:#a3e6ff;display:block;margin:18px 0}</style><h1>Open the existing reading Studio</h1><p>This owner-private preview contains the real original public Scripture samples. The full reader, saved verses and existing four-minute trial or sign-in operate on this same product’s canonical website. This preview does not simulate an account or copy protected reader data.</p><a href="https://adigunbible.hephzibahbehulah.com'+route+'">Continue to AdigunBible’s existing protected route ↗</a><a href="/#studio">Explore the original public verse canvas</a><a href="/">Return to the cinema</a></html>');
}
await writeFile(new URL('owner-preview-scope.json',out),JSON.stringify({product:'AdigunBible',native:'Original public three-sample Scripture canvas/gloss/passage/preset/motion/search/preferences',privateProtectedCorpusCopied:false,privateAccountOrTrialSimulated:false,productionEntryUnchanged:'/studio',previewOnlyNoticePaths:['/studio','/sign-in','/register','/reader/source-rights.html'],canonicalProduct:'https://adigunbible.hephzibahbehulah.com',limit:'Private public-sample proof is not full-reader/account/backend certification.'},null,2)+'\n');
console.log('Built small honest owner-private public-sample preview; production reader/build/auth untouched.');
