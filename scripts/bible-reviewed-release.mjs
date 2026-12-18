import {readFileSync,realpathSync,statSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {resolve,relative,isAbsolute} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspectReleaseGate} from './product-release-gate.mjs';
const recordPath='development/bible-reviewed-release.json';
function index(root){return new Map(execFileSync('git',['ls-files','--stage','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean).map(row=>{const split=row.indexOf('\t'),[mode,oid,stage]=row.slice(0,split).split(' ');if(stage!=='0')throw Error('Unmerged source');return[row.slice(split+1),{mode,oid}]}));}
export function sourceInventory(root=process.cwd()){return [...index(root).keys()].filter(p=>p!==recordPath).sort();}
export function gitBlob(bytes){return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');}
export function exactSource(files,root=process.cwd()){
 if(execFileSync('git',['rev-parse','--show-object-format'],{cwd:root,encoding:'utf8'}).trim()!=='sha1')throw Error('Unexpected repository object format');
 const entries=index(root),sparse=new Set(execFileSync('git',['ls-files','-v','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(x=>x.startsWith('S ')).map(x=>x.slice(2))),hash=createHash('sha256'),base=realpathSync(root);
 for(const path of files){
  if(typeof path!=='string'||isAbsolute(path)||path.split(/[\\/]/).includes('..'))throw Error('Nonlocal source path');
  const entry=entries.get(path);if(!entry||!['100644','100755'].includes(entry.mode))throw Error('Untracked/nonregular source');
  const full=resolve(base,path);let oid;
  if(existsSync(full)){const target=realpathSync(full),rel=relative(base,target);if(isAbsolute(rel)||rel.startsWith('..')||!statSync(target).isFile())throw Error('Escaping source');oid=gitBlob(readFileSync(target));}
  else{if(!sparse.has(path))throw Error('Missing materialized source');oid=entry.oid;}
  hash.update(path+'\0'+entry.mode+'\0'+oid+'\0');
 }
 return hash.digest('hex');
}
export function inspectReviewedBibleRelease(record,gate,root=process.cwd()){
 try{
  const canonical=inspectReleaseGate(gate,{root});
  return{reviewedFrontendAllowed:record.product==='AdigunBible'&&gate.product==='AdigunBible'&&record.authorization==='root-owner-delegated-bible-native-study-cinema-20261218-v1'&&record.fingerprintFormat==='git-blob-inventory-sha256-v1'&&canonical.errors.length===0&&JSON.stringify(record.files)===JSON.stringify(sourceInventory(root))&&record.sourceSHA256===exactSource(record.files,root)&&JSON.stringify([...record.allowedPending].sort())===JSON.stringify([...canonical.pending].sort()),canonicalReleaseGatePassed:canonical.releaseAllowed,pendingEvidenceStillPending:canonical.pending,scope:'Exact root-reviewed Bible frontend/cinema and original public-sample study only. Scripture/editorial/edition/protected-reader/account/trial source preserved. No full-reader/account/privacy/editorial or native-speaker certification.'};
 }catch{return{reviewedFrontendAllowed:false};}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const r=inspectReviewedBibleRelease(JSON.parse(readFileSync(recordPath)),JSON.parse(readFileSync('development/release-gate.json')));console.log(JSON.stringify(r));if(!r.reviewedFrontendAllowed)process.exitCode=1;}
