import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import{execFileSync}from'node:child_process';import{gitBlob}from'./bible-reviewed-release.mjs';
test('public sample renderer and all protected content outside the exact provisional Psalm update are unchanged',()=>{
 assert.equal(gitBlob(readFileSync('studio/studio.js')),'418184f45fb47926c680dfe8796d6555b8ee2164');
 const previous=execFileSync('git',['show','1dad6b0c0c78c5ee185538ea2b565a66c1de0c0f:index.html'],{encoding:'utf8',maxBuffer:32*1024*1024});
 const current=readFileSync('index.html','utf8');
 assert.equal(gitBlob(Buffer.from(previous)),'43aae0d912f81b79e913793e14d32a7cec2d0be4');
 assert.equal(gitBlob(Buffer.from(current)),'5a37dfaf812200fb101e680c9aedb0a772e15a11');
 const pattern=/const ownerBatchChapters=(\{[^\r\n]+\});/u;
 const before=JSON.parse(previous.match(pattern)[1]),after=JSON.parse(current.match(pattern)[1]);
 const ids=Array.from({length:80},(_,i)=>50+i).filter(n=>n<=66||(n>=84&&n<=106)||n>=117);
 assert.equal(ids.length,53);
 for(const id of ids){
  const next=after.PSA[id],old=before.PSA[id];
  assert.equal(next.inReview,true);
  assert.match(next.publicationNotice,/Provisional/);
  assert.equal(next.verses.length,old.verses.length);
  assert.deepEqual(next.verses.map(v=>v.number),old.verses.map(v=>v.number));
  after.PSA[id]=old;
 }
 assert.deepEqual(after,before);
 assert.equal(gitBlob(Buffer.from(current.replace(pattern,()=>previous.match(pattern)[0]))),gitBlob(Buffer.from(previous)));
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
