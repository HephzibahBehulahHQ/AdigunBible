import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import{execFileSync}from'node:child_process';import{gitBlob}from'./bible-reviewed-release.mjs';
test('original public Scripture sample renderer and protected corpus are byte-identical',()=>{
 assert.equal(gitBlob(readFileSync('studio/studio.js')),'418184f45fb47926c680dfe8796d6555b8ee2164');
 assert.equal(gitBlob(readFileSync('index.html')),'43aae0d912f81b79e913793e14d32a7cec2d0be4');
 assert.equal(gitBlob(readFileSync('reader-version-store.js')),'c60de75276172ce3a2d241e71a6e05a135e2c009');
});
test('four-minute trial, session verification and reader asset allowlist retain their reviewed implementation',()=>{
 const source=readFileSync('worker/index.mjs','utf8'),record=JSON.parse(readFileSync('development/account-reviewed-release.json'));
 assert.match(record.baseCommit,/^[a-f0-9]{40}$/);const baseline=execFileSync('git',['show',record.baseCommit+':worker/index.mjs'],{encoding:'utf8'});
 const section=(text,start,end)=>{const a=text.indexOf(start),b=text.indexOf(end,a);assert(a>=0&&b>a);return text.slice(a,b)};
 for(const [a,b]of [['async function guestExpiry','function guestReader'],['async function hasSession','function key']])assert.equal(section(source,a,b),section(baseline,a,b));
 assert.match(source,/const guestDurationMs = 240000;/);
 const allowlist=text=>text.split('\n').filter(line=>line.trim().startsWith('/^')&&line.includes('reader')).join('\n');assert(allowlist(source));assert.equal(allowlist(source),allowlist(baseline));
});
