import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync,writeFileSync,mkdtempSync,rmSync,unlinkSync}from'node:fs';import{tmpdir}from'node:os';import{join}from'node:path';import{execFileSync}from'node:child_process';import{exactSource,inspectReviewedBibleRelease}from'./bible-reviewed-release.mjs';
const record=()=>JSON.parse(readFileSync('development/bible-reviewed-release.json')),gate=()=>JSON.parse(readFileSync('development/release-gate.json'));
test('old frontend-only authority rejects account rollout while all13canonical gates remain pending',()=>{const r=inspectReviewedBibleRelease(record(),gate());assert.equal(r.reviewedFrontendAllowed,false);assert.equal(r.canonicalReleaseGatePassed,false);assert.equal(r.pendingEvidenceStillPending.length,13);});
test('foreign approvals, changed digest, altered pending record and path escape fail closed',()=>{for(const patch of[{product:'Adigun-AiBible'},{sourceSHA256:'changed'},{allowedPending:[]},{files:['../outside']}])assert.equal(inspectReviewedBibleRelease({...record(),...patch},gate()).reviewedFrontendAllowed,false);assert.throws(()=>exactSource(['../outside']));});
test('actual source mutation rejects approval; genuine sparse identity equals full source and missing ordinary file rejects',()=>{
 const root=mkdtempSync(join(tmpdir(),'bible-reviewed-'));try{
  execFileSync('git',['init','-q',root]);const file=join(root,'sample.js');writeFileSync(file,'original');execFileSync('git',['add','sample.js'],{cwd:root});const digest=exactSource(['sample.js'],root),r={...record(),files:['sample.js'],sourceSHA256:digest};assert.equal(inspectReviewedBibleRelease(r,gate(),root).reviewedFrontendAllowed,true);
  writeFileSync(file,'changed');assert.equal(inspectReviewedBibleRelease(r,gate(),root).reviewedFrontendAllowed,false);writeFileSync(file,'original');execFileSync('git',['update-index','--skip-worktree','sample.js'],{cwd:root});unlinkSync(file);assert.equal(exactSource(['sample.js'],root),digest);
  execFileSync('git',['update-index','--no-skip-worktree','sample.js'],{cwd:root});assert.throws(()=>exactSource(['sample.js'],root));
 }finally{rmSync(root,{recursive:true,force:true});}
});
