import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {exactSource,sourceInventory,gitBlob} from './bible-reviewed-release.mjs';
import {inspectReleaseGate} from './product-release-gate.mjs';
export const accountRecord='development/account-reviewed-release.json';
export const authorization='root-bounded-bible-account-rollout-20261220';
export const instruction='owner-24-product-account-rollout-bounded-progress-cloud-off';
export const allowedPaths=Object.freeze([
 '.github/workflows/pages.yml','development/account-rollout.md',accountRecord,
 'evidence/account-rollout/compact-mobile.png','scripts/account-browser.cjs','scripts/reader-isolation-browser.cjs','evidence/account-rollout/verified-owner-isolation.png',
 'scripts/account-reviewed-release.mjs','scripts/account-reviewed-release.test.mjs',
 'scripts/bible-reviewed-release.test.mjs','scripts/cinematic-native.test.mjs',
 'scripts/private-scope.test.mjs','scripts/private-workspace.test.mjs','scripts/product-access.test.mjs',
 'scripts/reader-workspace.mjs','scripts/test-private-workspace-sql.py','studio/product-controls.js',
 'supabase/migrations/20261220093000_adigunbible_private_workspace.sql','tests/private-workspace-isolation.sql',
 'ui/private-scope.mjs','ui/verified-owner-guard.mjs','scripts/verified-owner-guard.test.mjs','worker/account-page.mjs','worker/index.mjs','worker/private-workspace.mjs','wrangler.toml'
].sort());
export function inventory(root=process.cwd()){
 // Bind all tracked files, including the earlier review record, except this record itself.
 return [...new Set([...sourceInventory(root),'development/bible-reviewed-release.json'])].filter(p=>p!==accountRecord).sort();
}
export function scopeChecks(record,gate,{changed,config,gateBlob,sourceSHA256,files}){
 const reasons=[];
 if(record?.schemaVersion!==1||record.product!=='AdigunBible'||record.authorization!==authorization||record.instruction!==instruction)reasons.push('Current account instruction/authority missing.');
 if(record?.rootApproval!=='approved'||record.reviewedBy!=='/root'||!/^2026-12-20T/.test(record.reviewedAt||''))reasons.push('Exact current source awaits root review.');
 if(!/^[a-f0-9]{40}$/.test(record?.baseCommit||''))reasons.push('Reviewed base missing.');
 if(record?.fingerprintFormat!=='git-blob-inventory-sha256-v1'||record.sourceSHA256!==sourceSHA256||JSON.stringify(record.files)!==JSON.stringify(files))reasons.push('Exact tracked source fingerprint differs.');
 if(changed.some(p=>!allowedPaths.includes(p))||JSON.stringify(record.changedPaths)!==JSON.stringify([...changed].sort()))reasons.push('Changes escape the approved account paths.');
 if(record.gateBlob!==gateBlob||gate.gates?.some(g=>g.status!=='pending')||JSON.stringify(record.allowedPending?.slice().sort())!==JSON.stringify(gate.gates?.map(g=>g.id).sort()))reasons.push('Original pending release gates must remain unchanged.');
 if((config.match(/^PRIVATE_PROJECTS_ENABLED\s*=\s*"false"\s*$/gm)||[]).length!==2||/^PRIVATE_PROJECTS_ENABLED\s*=\s*"true"/m.test(config))reasons.push('Production and preview cloud must stay explicitly OFF.');
 if(record.appliedMigration!==false||record.cloudActivated!==false||record.livePrivacyCertified!==false)reasons.push('This scope cannot apply migration, activate cloud or certify live privacy.');
 return reasons;
}
export function inspectAccountRelease(record,gate,root=process.cwd()){
 try{
  const files=inventory(root),sourceSHA256=exactSource(files,root);
  const changed=execFileSync('git',['diff','--name-only','-z',record.baseCommit,'--'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
  const originalGate=execFileSync('git',['show',record.baseCommit+':development/release-gate.json'],{cwd:root});
  const currentGate=readFileSync(resolve(root,'development/release-gate.json'));
  const reasons=scopeChecks(record,gate,{changed,config:readFileSync(resolve(root,'wrangler.toml'),'utf8'),gateBlob:gitBlob(currentGate),sourceSHA256,files});
  if(gitBlob(originalGate)!==gitBlob(currentGate))reasons.push('Original gate document changed.');
  const canonical=inspectReleaseGate(gate,{root});reasons.push(...canonical.errors);
  return {boundedAccountAllowed:reasons.length===0,canonicalReleaseGatePassed:canonical.releaseAllowed,reasons,pending:canonical.pending,scope:'Exact root-reviewed compact account/challenge and private-workspace foundation only. New cloud OFF; migration unapplied; live two-account privacy, recovery and full product acceptance remain pending.'};
 }catch(error){return{boundedAccountAllowed:false,reasons:['Account review evidence unavailable: '+error.message]};}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const record=JSON.parse(readFileSync(accountRecord));const gate=JSON.parse(readFileSync('development/release-gate.json'));const result=inspectAccountRelease(record,gate);console.log(JSON.stringify(result));if(!result.boundedAccountAllowed)process.exitCode=1;}
