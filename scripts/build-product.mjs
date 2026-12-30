import {BRAND_HEADER,BRAND_FOOTER,BRAND_CSS,BRAND_CONTROL_HEAD} from '../ui/product-shell.mjs';
import {verifiedOwnerGuard} from '../ui/verified-owner-guard.mjs';
import {renderReaderWorkspace} from './reader-workspace.mjs';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const output = new URL('../dist-worker/', import.meta.url);
const repository = new URL('../', import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(new URL('reader/', output), { recursive: true });
await cp(new URL('.well-known/', repository), new URL('.well-known/', output), {recursive:true});
for (const file of ['manifest.webmanifest','app-icon-192.png','app-icon-512.png','_headers','robots.txt','sitemap.xml']) await cp(new URL(file,repository),new URL(file,output));
await cp(new URL('studio/', repository), new URL('studio-assets/', output), { recursive: true });
const controls=await readFile(new URL('studio/product-controls.js',repository),'utf8');
await writeFile(new URL('studio-assets/product-controls.js',output),'window.HB_CREATE_OWNER_GUARD='+verifiedOwnerGuard.toString()+';\n'+controls);
await cp(new URL('reader-copilot.js', repository), new URL('studio-assets/reader-copilot.js', output));
await cp(new URL('reader-copilot.js', repository), new URL('reader/reader-copilot.js', output));
const landing=await readFile(new URL('studio/index.html',repository),'utf8');
await writeFile(new URL('studio-assets/index.html',output),landing.replace('<!-- HB_HEADER -->',BRAND_HEADER).replace('<!-- HB_FOOTER -->',BRAND_FOOTER).replace('</head>',BRAND_CONTROL_HEAD+'<style>'+BRAND_CSS+'</style></head>'));
const reader = await renderReaderWorkspace(await readFile(new URL('index.html', repository), 'utf8'));
const signOut = '<form method="post" action="/sign-out" style="padding:1rem"><button type="submit">Sign out of AdigunBible</button></form>';
await writeFile(new URL('reader/index.html', output), reader.replace('<body>', '<body>' + signOut));
await cp(new URL('source-rights.html', repository), new URL('reader/source-rights.html', output));
await cp(new URL('reader-language-views.js', repository), new URL('reader/reader-language-views.js', output));
await cp(new URL('reader-version-store.js', repository), new URL('reader/reader-version-store.js', output));
await cp(new URL('reader-language-genesis-1.js', repository), new URL('reader/reader-language-genesis-1.js', output));
await cp(new URL('data/books/', repository), new URL('reader/versions/', output), { recursive: true });
await cp(new URL('data/ai-edition/', repository), new URL('reader/ai-edition/', output), { recursive: true });
await cp(new URL('data/extra-editions/', repository), new URL('reader/extra-editions/', output), { recursive: true });

const localScripts = new Set([...reader.matchAll(/<script src="([^"\/]+\/(?:chapter-\d+|render-verse)\.js)"><\/script>/g)].map(([, file]) => file));
for (const file of localScripts) {
  await mkdir(new URL(`reader/${file.slice(0, file.indexOf('/'))}/`, output), { recursive: true });
  await cp(new URL(file, repository), new URL(`reader/${file}`, output));
}

