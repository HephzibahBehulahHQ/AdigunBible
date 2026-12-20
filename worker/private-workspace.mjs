// Product-local account/workspace API. Tables and provider configuration must be
// deployed separately; never pretend that browser storage is account cloud.
const identityCookie='__Host-adigunbible-identity';
const encoder=new TextEncoder();
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const namespace='adigunbible';
const compact=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const bytes=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
async function key(env){const raw=await crypto.subtle.digest('SHA-256',encoder.encode('adigunbible-private-workspace:'+env.BIBLE_SESSION_SECRET));return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt'])}
export function clearIdentityCookie(){return `${identityCookie}=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Lax`}
export async function makeIdentityCookie(env,auth,ttl){
 if(!uuid.test(auth?.user?.id||'')||typeof auth.access_token!=='string'||auth.access_token.length>3000)return clearIdentityCookie();
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const sealed=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(env),encoder.encode(JSON.stringify({userID:auth.user.id,accessToken:auth.access_token,expires:Date.now()+ttl*1000})));
 const value=`${identityCookie}=${compact(iv)}.${compact(sealed)}; Path=/; Max-Age=${ttl}; Secure; HttpOnly; SameSite=Lax`;
 if(encoder.encode(value).length>3800)return clearIdentityCookie();
 return value;
}
async function identity(request,env){
 const value=request.headers.get('Cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith(identityCookie+'='))?.slice(identityCookie.length+1);
 if(!value||!/^[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]{20,3800}$/.test(value))return null;
 try{const [iv,sealed]=value.split('.');const data=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv)},await key(env),bytes(sealed))));return data.expires>Date.now()&&uuid.test(data.userID)&&typeof data.accessToken==='string'?data:null}catch{return null}
}
async function limitedText(request,max=1100000){
 const declared=request.headers.get('Content-Length');if(declared&&(!/^\d+$/.test(declared)||Number(declared)>max))return null;
 if(!request.body)return '';const reader=request.body.getReader(),chunks=[];let total=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>max){await reader.cancel();return null}chunks.push(value)}const all=new Uint8Array(total);let at=0;for(const c of chunks){all.set(c,at);at+=c.length}return new TextDecoder().decode(all)}finally{reader.releaseLock()}
}
function nativeDocument(value){return value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===2&&value.format==='adigunbible-study-v1'&&Array.isArray(value.references)&&value.references.length<=10000&&value.references.every(x=>typeof x==='string'&&/^[^.]{1,60}\.\d{1,3}\.\d{1,3}$/.test(x))}
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store','Cloudflare-CDN-Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
async function provider(env,id,path,options={}){
 const headers={apikey:env.SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+id.accessToken,...options.headers};
 return fetch(new URL(path,env.SUPABASE_URL),{...options,headers,signal:AbortSignal.timeout(10000)});
}
export async function revokeWorkspaceSession(request,env){
 if(env.PRIVATE_PROJECTS_ENABLED!=='true'||env.PRODUCT_ACCOUNT_PREFIX!=='adigunbible')return true;
 const id=await identity(request,env);if(!id)return true;
 try{const response=await provider(env,id,'/rest/v1/rpc/adigunbible_revoke_workspace_session',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});return response.ok}catch{return false}
}
export async function privateWorkspace(request,env,{identityEpoch}={}){
 const url=new URL(request.url),path=url.pathname;
 if(!['GET','POST','PATCH','DELETE'].includes(request.method))return json({error:'method_not_allowed'},405);
 if(request.method!=='GET'&&request.headers.get('Origin')!==url.origin)return json({error:'origin_not_allowed'},403);
 if(!env.BIBLE_SESSION_SECRET||!env.SUPABASE_URL||!env.SUPABASE_PUBLISHABLE_KEY)return json({error:'account_unavailable'},503);
 const id=await identity(request,env);if(!id||!identityEpoch)return json({error:'sign_in_required'},401);
 try{
  // Re-check the provider identity, not a client owner field or an email address.
  const checked=await provider(env,id,'/auth/v1/user');
  if(checked.status===401||checked.status===403)return json({error:'sign_in_required'},401);
  if(!checked.ok)return json({error:'account_unavailable'},503);
  const user=await checked.json();if(user.id!==id.userID||!user.email_confirmed_at||user.is_anonymous)return json({error:'sign_in_required'},401);
  let cloudAvailable=false,sessionUnavailable=false;const configured=env.PRIVATE_PROJECTS_ENABLED==='true'&&env.PRODUCT_ACCOUNT_PREFIX==='adigunbible';
  if(configured){const session=await provider(env,id,'/rest/v1/rpc/adigunbible_has_workspace_session',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});sessionUnavailable=!session.ok;cloudAvailable=session.ok&&await session.json()===true}
  if(configured&&!cloudAvailable)return json({error:sessionUnavailable?'account_unavailable':'sign_in_required'},sessionUnavailable?503:401);
  if(path==='/api/account'&&request.method==='GET')return json({product:namespace,userID:id.userID,identityEpoch,expiresAt:id.expires,email:user.email,cloudAvailable,cloudUnavailableReason:cloudAvailable?null:!configured?'private_workspace_not_configured':sessionUnavailable?'private_workspace_unavailable':'fresh_product_sign_in_required'});
  if(!configured)return json({error:'private_workspace_not_configured'},503);
  if(sessionUnavailable)return json({error:'private_workspace_unavailable'},503);
  if(!cloudAvailable)return json({error:'fresh_product_sign_in_required'},401);
  const profile=path==='/api/account/profile';
  const projectMatch=path.match(/^\/api\/projects(?:\/([a-f0-9-]{36}))?$/i);
  if(!profile&&!projectMatch)return json({error:'not_found'},404);
  const projectID=projectMatch?.[1];if(projectID&&!uuid.test(projectID))return json({error:'not_found'},404);
  const params=new URLSearchParams({owner_id:'eq.'+id.userID,product_id:'eq.'+namespace});
  if(projectID)params.set('id','eq.'+projectID);
  params.set('select',profile?'display_name,avatar_data_url,updated_at':projectID?'id,title,document,revision,updated_at':'id,title,revision,updated_at');
  const table=profile?'adigunbible_private_profiles':'adigunbible_private_projects';
  if(profile&&request.method==='POST')params.set('on_conflict','owner_id,product_id');
  let body;
  if(request.method==='POST'||request.method==='PATCH'){
   if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'json_required'},415);
   const source=await limitedText(request);if(source===null)return json({error:'document_too_large'},413);
   try{body=JSON.parse(source)}catch{return json({error:'invalid_json'},400)}
   if(!body||typeof body!=='object'||Array.isArray(body)||'owner_id'in body||'product_id'in body||'id'in body)return json({error:'invalid_document'},400);
   if(profile){
    if(!['POST','PATCH'].includes(request.method)||typeof body.display_name!=='string'||body.display_name.trim().length>80||Object.keys(body).some(k=>!['display_name','avatar_data_url'].includes(k)))return json({error:'invalid_profile'},400);
    if(body.avatar_data_url!=null&&(!/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(body.avatar_data_url)||body.avatar_data_url.length>180000))return json({error:'invalid_avatar'},400);
    body={display_name:body.display_name.trim(),avatar_data_url:body.avatar_data_url||null};
   }else{
    if(typeof body.title!=='string'||!body.title.trim()||body.title.length>160||!nativeDocument(body.document)||Object.keys(body).some(k=>!['title','document','expected_revision'].includes(k)))return json({error:'invalid_document'},400);
    if(request.method==='PATCH'){if(!Number.isSafeInteger(body.expected_revision)||body.expected_revision<1)return json({error:'revision_required'},400);params.set('revision','eq.'+body.expected_revision);body={title:body.title.trim(),document:body.document,revision:body.expected_revision+1}}else{if('expected_revision'in body)return json({error:'invalid_document'},400);body={title:body.title.trim(),document:body.document}};
   }
   if(request.method==='POST')Object.assign(body,{owner_id:id.userID,product_id:namespace});
  }
  if(!profile&&((request.method==='POST'&&projectID)||(['PATCH','DELETE'].includes(request.method)&&!projectID)))return json({error:'invalid_operation'},400);
  if(profile&&request.method==='DELETE')return json({error:'method_not_allowed'},405);
  const response=await provider(env,id,'/rest/v1/'+table+'?'+params,{method:request.method,headers:{'Content-Type':'application/json',Prefer:profile&&request.method==='POST'?'return=representation,resolution=merge-duplicates':'return=representation'},...(body?{body:JSON.stringify(body)}:{})});
  if(!response.ok)return json({error:response.status===401?'sign_in_required':'private_workspace_unavailable'},response.status===401?401:503);
  const records=await response.json();if(!Array.isArray(records))return json({error:'private_workspace_unavailable'},503);
  if(projectID&&records.length===0)return json({error:request.method==='PATCH'?'not_found_or_revision_changed':'not_found'},request.method==='PATCH'?409:404);
  return json({product:namespace,userID:id.userID,records});
 }catch{return json({error:'account_unavailable'},503)}
}

export async function workspaceOwner(request,env){return (await identity(request,env))?.userID||null}
