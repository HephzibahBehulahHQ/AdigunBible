import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import{gitBlob}from'./bible-reviewed-release.mjs';
test('original public Scripture sample renderer and protected corpus are byte-identical',()=>{
 assert.equal(gitBlob(readFileSync('studio/studio.js')),'418184f45fb47926c680dfe8796d6555b8ee2164');
 assert.equal(gitBlob(readFileSync('index.html')),'43aae0d912f81b79e913793e14d32a7cec2d0be4');
 assert.equal(gitBlob(readFileSync('reader-version-store.js')),'c60de75276172ce3a2d241e71a6e05a135e2c009');
});
test('worker authentication/trial/reader implementation changes only exact public static assets',()=>{
 let source=readFileSync('worker/index.mjs','utf8');source=source.replace("import {publicCinemaAssets} from '../ui/cinematic-assets.mjs';\n",'').replace('      if(publicCinemaAssets.has(url.pathname))return publicUIResponse(await env.ASSETS.fetch(request));\n','');
 assert.equal(gitBlob(Buffer.from(source)),'0f37604b2a173de2641e0c773ee075cdc815fa67');
});
