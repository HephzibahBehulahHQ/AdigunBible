import {readFileSync,writeFileSync} from 'node:fs';import{createHash}from'node:crypto';
const paths=['supabase/migrations/20261220093000_adigunbible_private_workspace.sql','supabase/migrations/20261220103000_adigunbible_verified_workspace_sessions.sql'];
const bodies=paths.map(path=>{const source=readFileSync(path,'utf8');const hash=createHash('sha256').update(source).digest('hex');return '-- Source '+path+' SHA256 '+hash+'\n'+source.replace(/^begin;\s*$/gmi,'').replace(/^commit;\s*$/gmi,'').trim()});
writeFileSync('supabase/deploy/adigunbible-private-workspace-atomic.sql','-- REVIEW REQUIRED: apply this pair as ONE transaction; cloud remains OFF.\nBEGIN;\n'+bodies.join('\n\n')+'\nCOMMIT;\n');
