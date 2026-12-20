import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test, mock } from 'node:test';
import worker from '../worker/index.mjs';

// Node does not provide the Workers streaming HTML transformer. Preserve response
// bytes here; the product-scope tests separately inspect the injected bootstrap.
if(!globalThis.HTMLRewriter)globalThis.HTMLRewriter=class{on(){return this}transform(response){return response}};

const origin = 'https://adigunbible.hephzibahbehulah.com';
const chapter = '/reader/Matthew/chapter-1.js';
const protectedReaderAssets = ['/reader/reader-copilot.js', '/reader/Acts/chapter-8.js', '/reader/1%20Corinthians/chapter-1.js', '/reader/Revelation/chapter-22.js', '/reader/reader-language-views.js', '/reader/reader-language-genesis-1.js', '/reader/reader-version-store.js', '/reader/source-rights.html', '/reader/source-rights', '/reader/versions/GEN.json', '/reader/versions/JHN.json', '/reader/ai-edition/GEN.json', '/reader/ai-edition/JHN.json', '/reader/ai-edition/NOTICE.txt', '/reader/extra-editions/deu-elberfelder1905/GEN.json', '/reader/extra-editions/hausa2020/NOTICE.txt'];
const env = {
  SUPABASE_URL: 'https://example.supabase.co',
  SUPABASE_PUBLISHABLE_KEY: 'test-publishable',
  PRODUCT_ACCOUNT_PREFIX: 'adigunbible_preview',
  BIBLE_SESSION_SECRET: 'test-session-key',
  BIBLE_ACTIVATION_SECRET: 'test-activation-proof',
  AUTH_LIMITER: { limit: async () => ({ success: true }) },
  ASSETS: { fetch: async request => new Response(new URL(request.url).pathname) }
};
const email = 'reader@example.com';
const password = 'a Bible-only password';

function request(path, options, bindings = env) {
  return worker.fetch(new Request(origin + path, options), bindings);
}

function post(path, fields, cookie = '', requestOrigin = origin) {
  return request(path, {
    method: 'POST',
    headers: { Origin: requestOrigin, Cookie: cookie },
    body: new URLSearchParams(fields)
  });
}

test('signed-out visitors can open product forms but cannot access any reader file', async () => {
  assert.equal(await (await request('/')).text(), '/studio-assets/');
  assert.match(await (await request('/register')).text(), /value="register">Create account/);
  assert.match(await (await request('/sign-in')).text(), /value="login">Sign in/);
  assert.equal((await request('/reader/')).headers.get('Location'), '/');
  const entry=await request('/studio');assert.equal(entry.status,200);assert.equal(entry.headers.get('Set-Cookie'),null);assert.match(await entry.text(),/id="studio-entry" method="post" action="\/try"/);
  assert.equal((await request(chapter)).status, 401);
  for (const path of protectedReaderAssets) assert.equal((await request(path)).status, 401);
  assert.equal((await request(chapter, { method: 'HEAD' })).status, 401);
  assert.equal((await request('/Matthew/chapter-1.js')).status, 404);
  for (const name of ['__Host-adigunsps', '__Host-adigunbible-otp-session']) {
    assert.equal((await request(chapter, { headers: {Cookie: name + '=other-session'} })).status, 401);
  }
  assert.equal((await post('/session', {intent: 'register', email}, '', 'https://adigunsps.hephzibahbehulah.com')).status, 403);
});

test('a verified shared identity must enter an emailed code to activate, then sign in separately', async () => {
  let active = false;
  let registeredProof;
  let providerRequests = 0;
  const provider = mock.method(globalThis, 'fetch', async (url, options) => {
    providerRequests++;
    const data = JSON.parse(options.body);
    if (url.pathname === '/auth/v1/otp') {
      assert.equal(data.email, email);
      assert.equal(typeof data.create_user, 'boolean');
      return Response.json({});
    }
    if (url.pathname === '/auth/v1/verify') {
      assert.equal(data.email, email);
      assert.equal(data.type, 'email');
      if (data.token !== '123456') return Response.json({}, {status: 403});
      return Response.json({access_token: 'provider-otp-token', expires_in: 3600,
        user: { email, email_confirmed_at: '2026-11-22' }});
    }
    if (url.pathname.endsWith('_activate_password_account')) {
      assert.equal(options.headers.Authorization, 'Bearer provider-otp-token');
      assert.equal(data.activation_proof, env.BIBLE_ACTIVATION_SECRET);
      assert.equal(data.email_address, email);
      assert.match(data.password_proof, /^[a-f0-9]{64}$/);
      assert.equal(active, false);
      registeredProof = data.password_proof;
      active = true;
      return Response.json(true);
    }
    assert.equal(url.pathname, '/rest/v1/rpc/adigunbible_preview_password_sign_in');
    assert.equal(options.headers.Authorization, undefined);
    assert.equal(data.email_address, email);
    return Response.json(active && data.password_proof === registeredProof);
  });

  try {
    const start = async intent => {
      const response = await post('/session', {intent, email, password});
      assert.equal(response.status, 303);
      const page=await request(response.headers.get('Location'),{headers:{Cookie:response.headers.get('Set-Cookie').split(';')[0]}});
      assert.match(await page.text(), /name="code".*autocomplete="one-time-code"/);
      return response.headers.get('Set-Cookie').split(';')[0];
    };
    const verify = (intent, cookie, code = '123456') => post('/verify-email', {intent, code}, cookie);

    const foreign = await post('/session', {intent: 'login', email, password});
    assert.equal(foreign.status, 401);
    assert.equal(active, false);

    const pending = await start('register');
    assert.equal(active, false);
    const beforeRejected = providerRequests;
    assert.equal((await verify('register', '')).status, 400);
    const tampered = pending.slice(0, -1) + (pending.endsWith('0') ? '1' : '0');
    assert.equal((await verify('register', tampered)).status, 400);
    assert.equal((await verify('login', pending)).status, 400);
    assert.equal(providerRequests, beforeRejected);
    assert.equal((await verify('register', pending, '000000')).status, 401);
    assert.equal(active, false);

    const registered = await verify('register', pending);
    assert.match(await registered.text(), /account is active/);
    assert.equal(active, true);
    assert.ok(!registered.headers.get('Set-Cookie').includes('__Host-adigunbible-password-session='));

    const wrongPassword = await post('/session', {intent: 'login', email, password: 'another product password'});
    assert.equal(wrongPassword.status, 401);
    assert.equal(wrongPassword.headers.get('Set-Cookie'), null);
    const pendingLogin = await start('login');
    assert.equal((await request(chapter, {headers: {Cookie: pendingLogin}})).status, 401);
    assert.equal((await verify('login', pendingLogin, '000000')).status, 401);
    const signedIn = await verify('login', pendingLogin);
    assert.equal(signedIn.headers.get('Location'), '/reader/');
    const sessionCookie = signedIn.headers.getSetCookie().find(value => value.startsWith('__Host-adigunbible-password-session='));
    assert.match(sessionCookie, /; Path=\/; Max-Age=3600; Secure; HttpOnly; SameSite=Lax$/);
    const signedInRequest = {headers: {Cookie: sessionCookie.split(';')[0]}};
    assert.equal((await request('/studio',signedInRequest)).headers.get('Location'),'/reader/#studio');
    for (const path of ['/reader/', chapter, ...protectedReaderAssets]) {
      const response = await request(path, signedInRequest);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('Cache-Control'), 'private, no-store');
    }
    assert.equal((await request(chapter, signedInRequest, {...env, BIBLE_SESSION_SECRET: 'other-key'})).status, 401);
    const logout = await post('/sign-out', {});
    assert.ok(logout.headers.getSetCookie().every(value => value.includes('Max-Age=0')));
  } finally {
    provider.mock.restore();
  }
});

test('the packaged reader includes sign-out and every chapter script it references', async () => {
  const reader = await readFile('dist-worker/reader/index.html', 'utf8');
  assert.match(reader, /action="\/sign-out"/);
  const scripts = [...reader.matchAll(/<script[^>]*src=["']((?:Matthew|Mark|Luke|John)\/[^"']+)["']/g)];
  assert.ok(scripts.length > 0);
  await Promise.all(scripts.map(([, path]) => readFile('dist-worker/reader/' + path)));
  for (const file of ['reader-language-views.js', 'reader-language-genesis-1.js', 'reader-version-store.js']) {
    assert.match(reader, new RegExp(`<script src="${file}"></script>`));
    await readFile('dist-worker/reader/' + file);
  }
  for (const book of ['GEN', 'JHN', 'ROM']) {
    const data = JSON.parse(await readFile(`dist-worker/reader/ai-edition/${book}.json`, 'utf8'));
    assert.ok(data['1']['1']);
  }
  const elberfelder = JSON.parse(await readFile('dist-worker/reader/extra-editions/deu-elberfelder1905/GEN.json', 'utf8'));
  assert.match(elberfelder['1']['1'], /^Im Anfang/u);
  for (const book of ['GEN', 'PSA', 'JHN']) {
    const data = JSON.parse(await readFile(`dist-worker/reader/versions/${book}.json`, 'utf8'));
    assert.ok(data['1']['1'].german);
  }
  assert.ok(reader.indexOf('class="language-rail"') > reader.indexOf('</article>'));
  assert.match(reader, /href="source-rights\.html"/);
  assert.match(await readFile('dist-worker/reader/source-rights.html', 'utf8'), /Copyright © 2009, 2017 by Biblica/);
});

test('a guest can read through 3:59 and cannot restart the trial at 4:00', async () => {
  const startTime = Date.parse('2026-11-22T12:00:00Z');
  mock.timers.enable({ apis: ['Date'], now: startTime });
  try {
    assert.match(await (await request('/register')).text(), /Try the reader for four minutes/);
    assert.equal((await post('/try', {}, '', 'https://adigunsps.hephzibahbehulah.com')).status, 403);
    const trial = await post('/try', {});
    assert.equal(trial.headers.get('Location'), '/reader/');
    const cookie = trial.headers.get('Set-Cookie').split(';')[0];
    const headers = { Cookie: cookie };
    assert.equal((await request('/studio',{headers})).headers.get('Location'),'/reader/#studio');
    mock.timers.setTime(startTime + 239999);
    assert.equal((await request(chapter, { headers })).status, 200);
    for (const path of protectedReaderAssets) assert.equal((await request(path, { headers })).status, 200);
    const resume = await post('/try', {}, cookie);
    assert.equal(resume.headers.get('Location'), '/reader/');
    assert.equal(resume.headers.get('Set-Cookie'), null);
    mock.timers.setTime(startTime + 240000);
    assert.equal((await request(chapter, { headers })).status, 401);
    assert.equal((await request('/reader/', { headers })).headers.get('Location'), '/');
    const restart = await post('/try', {}, cookie);
    assert.equal(restart.headers.get('Location'), '/register');
    assert.equal(restart.headers.get('Set-Cookie'), null);
    assert.equal((await request('/studio',{headers})).headers.get('Location'),'/register');
    const landing = await (await request('/register', { headers })).text();
    assert.match(landing, /four-minute trial ended/);
    assert.doesNotMatch(landing, /action="\/try"/);
  } finally {
    mock.timers.reset();
  }
});


test('workspace packaging preserves original reader markup and substitutes only the owned shell', async () => {
  const {renderReaderWorkspace}=await import('./reader-workspace.mjs');
  const original='<html><head><title>Reader</title></head><body><main id="reader">Original passage wording stays unchanged.</main></body></html>';
  const built=await renderReaderWorkspace(original);
  assert.ok(built.includes('<main id="reader">Original passage wording stays unchanged.</main>'));
  assert.match(built,/id="hb-reader-workspace"/);
  assert.doesNotMatch(built,/__HB_HEADER_JSON__|__HB_FOOTER_JSON__/);
  for(const name of ['Elektroniker','Trading','AI','Evangelist','Politics'])assert.ok(built.includes('products?brand='+name));
});

test('public landing and UI assets cannot reuse a stale release from browser or CDN cache',async()=>{
 for(const path of ['/','/studio-assets/studio.css','/studio-assets/studio.js','/studio-assets/reader-copilot.js','/studio-assets/product-controls.js','/studio-assets/product-controls.css']){
  const response=await request(path);
  assert.equal(response.status,200);
  assert.equal(response.headers.get('Cache-Control'),'no-store');
  assert.equal(response.headers.get('Cloudflare-CDN-Cache-Control'),'no-store');
 }
});

test('studio GET and prefetch never mint a lease; only the existing same-origin POST can start it',async()=>{
 for(const headers of [{},{Purpose:'prefetch'},{'Sec-Purpose':'prefetch'}]){
  const response=await request('/studio',{headers});assert.equal(response.status,200);assert.equal(response.headers.get('Set-Cookie'),null);assert.equal(response.headers.get('Cache-Control'),'no-store');
 }
 assert.equal((await request('/try',{method:'POST',headers:{Origin:'https://other.invalid'}})).status,403);
});

test('only the six reviewed public film assets are available outside the reader session',async()=>{
 const {readdir}=await import('node:fs/promises');const entries=await readdir(new URL('../studio/media/',import.meta.url),{withFileTypes:true});assert.deepEqual(entries.filter(x=>x.isDirectory()).map(x=>x.name),['cinema']);const files=entries.filter(x=>x.isFile()).map(x=>x.name);assert.equal(files.length,6);
 for(const file of files){const path='/studio-assets/media/'+file;assert.equal((await request(path)).status,200);assert.equal(await(await request(path)).text(),path);}
 assert.equal((await request('/studio-assets/media/unreviewed.pdf')).status,404);assert.equal((await request('/reader/reader-copilot.js')).status,401);
});


test('public artifact contains exactly the six reviewed public media files',async()=>{
 const {readdir}=await import('node:fs/promises');const entries=await readdir(new URL('../dist-worker/studio-assets/media/',import.meta.url),{withFileTypes:true});assert.deepEqual(entries.filter(x=>x.isDirectory()).map(x=>x.name),['cinema']);const files=entries.filter(x=>x.isFile()).map(x=>x.name);assert.equal(files.length,6);assert.ok(files.every(file=>/\.(?:mp4|jpg|vtt)$/.test(file)));const {createHash}=await import('node:crypto');for(const file of files){const original=await readFile(new URL('../studio/media/'+file,import.meta.url));const packaged=await readFile(new URL('../dist-worker/studio-assets/media/'+file,import.meta.url));assert.equal(createHash('sha256').update(packaged).digest('hex'),createHash('sha256').update(original).digest('hex'));}
});

test('only exact new cinematic assets are public; reader and arbitrary paths remain guarded',async()=>{
 const {publicCinemaAssets}=await import('../ui/cinematic-assets.mjs');
 assert.equal(publicCinemaAssets.size,13);
 for(const path of publicCinemaAssets){assert.ok(path.startsWith('/studio-assets/'));const response=await request(path);assert.equal(response.status,200,path);assert.equal(await response.text(),path);}
 for(const path of ['/studio-assets/media/cinema/unreviewed.mp4','/studio-assets/media/cinema/reader.json','/studio-assets/cinematic-private.js','/studio-assets/reader-workspace.js'])assert.equal((await request(path)).status,404,path);
 for(const path of ['/reader/versions/GEN.json','/reader/reader-copilot.js','/reader/source-rights.html'])assert.equal((await request(path)).status,401,path);
});
test('all exact cinema assets package byte-identically without exposing editorial sources',async()=>{
 const {publicCinemaAssets}=await import('../ui/cinematic-assets.mjs');const {createHash}=await import('node:crypto');
 for(const path of publicCinemaAssets){const relative=path.replace('/studio-assets/','');const source=await readFile(new URL('../studio/'+relative,import.meta.url));const artifact=await readFile(new URL('../dist-worker/studio-assets/'+relative,import.meta.url));assert.equal(createHash('sha256').update(artifact).digest('hex'),createHash('sha256').update(source).digest('hex'),path);}
});

test('closing and reopening an active challenge resumes verification without sending more mail',async()=>{let sent=0;const p=mock.method(globalThis,'fetch',async()=>{sent++;return Response.json({})});try{const start=await post('/session',{intent:'register',email,password});const cookie=start.headers.get('Set-Cookie').split(';')[0];const resume=await request('/register',{headers:{Cookie:cookie}});assert.match(await resume.text(),/verify-email/);assert.equal(sent,1);const fresh=await request('/register?fresh=1',{headers:{Cookie:cookie}});assert.match(await fresh.text(),/action="\/session"/);assert.equal(sent,1)}finally{p.mock.restore()}});
test('provider Retry-After is retained without guessing an app cooldown',async()=>{const p=mock.method(globalThis,'fetch',async()=>Response.json({},{status:429,headers:{'Retry-After':'73'}}));try{const r=await post('/session',{intent:'register',email,password});assert.equal(r.status,429);assert.equal(r.headers.get('Retry-After'),'73')}finally{p.mock.restore()}});

test('IP throttling still rejects before parsing credential bodies',async()=>{let parsed=false;const request=new Request(origin+'/session',{method:'POST',headers:{Origin:origin},body:'ignored'});request.formData=async()=>{parsed=true;throw Error('must not parse throttled body')};const response=await worker.fetch(request,{...env,AUTH_LIMITER:{limit:async()=>({success:false})}});assert.equal(response.status,429);assert.equal(parsed,false)});

test('cloud-enabled sign-in binds only after password and fresh OTP, and failed binding never mints a session',async()=>{
 for(const bind of [false,true]){const calls=[];const bindings={...env,PRODUCT_ACCOUNT_PREFIX:'adigunbible',PRIVATE_PROJECTS_ENABLED:'true'};const p=mock.method(globalThis,'fetch',async(url,options)=>{calls.push(url.pathname);const body=JSON.parse(options.body);if(url.pathname==='/auth/v1/otp')return Response.json({});if(url.pathname==='/auth/v1/verify')return Response.json({access_token:'verified-test-token',expires_in:3600,user:{id:'11111111-1111-4111-8111-111111111111',email,email_confirmed_at:'now'}});if(url.pathname.endsWith('_password_sign_in'))return Response.json(true);assert.equal(url.pathname,'/rest/v1/rpc/adigunbible_create_workspace_session');assert.equal(options.headers.Authorization,'Bearer verified-test-token');assert.equal(body.activation_proof,env.BIBLE_ACTIVATION_SECRET);assert.equal(body.email_address,email);assert.match(body.password_proof,/^[a-f0-9]{64}$/);return Response.json(bind)});
  try{const start=await request('/session',{method:'POST',headers:{Origin:origin},body:new URLSearchParams({intent:'login',email,password})},bindings);const challenge=start.headers.get('Set-Cookie').split(';')[0];const verify=await request('/verify-email',{method:'POST',headers:{Origin:origin,Cookie:challenge},body:new URLSearchParams({intent:'login',code:'123456'})},bindings);assert.equal(verify.status,bind?303:503);assert.equal((verify.headers.get('Set-Cookie')||'').includes('__Host-adigunbible-password-session='),bind);assert.deepEqual(calls.map(x=>x.split('/').pop()),['adigunbible_password_sign_in','otp','verify','adigunbible_password_sign_in','adigunbible_create_workspace_session']);}finally{p.mock.restore()}
 }
});

test('recovery resumes without mail on GET, changes password only after OTP and requires a separate fresh sign-in',async()=>{
 let mails=0,resets=0;const bindings={...env,PRODUCT_ACCOUNT_PREFIX:'adigunbible'};const p=mock.method(globalThis,'fetch',async(url,options)=>{const body=JSON.parse(options.body);if(url.pathname==='/auth/v1/otp'){mails++;assert.equal(body.create_user,false);return Response.json({})}if(url.pathname==='/auth/v1/verify'){if(body.token!=='123456')return Response.json({},{status:403});return Response.json({access_token:'verified-recovery-token',expires_in:3600,user:{id:'11111111-1111-4111-8111-111111111111',email,email_confirmed_at:'now'}})}assert.equal(url.pathname,'/rest/v1/rpc/adigunbible_reset_password_account');assert.equal(options.headers.Authorization,'Bearer verified-recovery-token');assert.equal(body.activation_proof,env.BIBLE_ACTIVATION_SECRET);assert.match(body.password_proof,/^[a-f0-9]{64}$/);resets++;return Response.json(true)});
 try{const start=await request('/session',{method:'POST',headers:{Origin:origin},body:new URLSearchParams({intent:'reset',email,password:'new separate product password'})},bindings);assert.equal(start.status,303);assert.equal(start.headers.get('Location'),'/reset-password');const challenge=start.headers.get('Set-Cookie').split(';')[0];const resumed=await request('/reset-password',{headers:{Cookie:challenge}},bindings);assert.match(await resumed.text(),/value="reset"/);assert.equal(mails,1);assert.equal(resets,0);const bad=await request('/verify-email',{method:'POST',headers:{Origin:origin,Cookie:challenge},body:new URLSearchParams({intent:'reset',code:'000000'})},bindings);assert.equal(bad.status,401);assert.equal(resets,0);const done=await request('/verify-email',{method:'POST',headers:{Origin:origin,Cookie:challenge},body:new URLSearchParams({intent:'reset',code:'123456'})},bindings);assert.equal(done.status,303);assert.equal(done.headers.get('Location'),'/sign-in?recovered=1#signed-out');assert.equal(resets,1);assert.doesNotMatch(done.headers.get('Set-Cookie'),/__Host-adigunbible-password-session=\d/);const next=await request('/sign-in?recovered=1',{},bindings);assert.match(await next.text(),/Password reset/);assert.equal(mails,1);assert.equal(resets,1);}finally{p.mock.restore()}
});
