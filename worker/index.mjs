import {accountPage} from './account-page.mjs';
import {readerScopeScript} from '../ui/private-scope.mjs';
import {makeIdentityCookie,clearIdentityCookie,privateWorkspace,workspaceOwner,revokeWorkspaceSession} from './private-workspace.mjs';
import {publicCinemaAssets} from '../ui/cinematic-assets.mjs';
import {BRAND_HEADER,BRAND_FOOTER,BRAND_CSS,BRAND_CONTROL_HEAD} from '../ui/product-shell.mjs';
const cookieName = '__Host-adigunbible-password-session';
const encoder = new TextEncoder();
const sessionSeconds = 3600;
const challengeName = '__Host-adigunbible-email-check';
const challengeSeconds = 600;
const guestCookie = '__Host-adigunbible-trial';
const guestDurationMs = 240000;
const guestCookieAge = 60 * 60 * 24 * 365;
// Reviewed first-party recordings only; no source files or private reader data.
const publicStudyFilms=new Set(["/studio-assets/media/adigunbible-study-landscape-3d6ec7d344ea.mp4","/studio-assets/media/adigunbible-study-landscape-3d6ec7d344ea.jpg","/studio-assets/media/adigunbible-study-landscape-3d6ec7d344ea.en.vtt","/studio-assets/media/adigunbible-study-portrait-a03323853cd8.mp4","/studio-assets/media/adigunbible-study-portrait-a03323853cd8.jpg","/studio-assets/media/adigunbible-study-portrait-a03323853cd8.en.vtt"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if(url.pathname==='/api/account'||url.pathname==='/api/account/profile'||url.pathname==='/api/projects'||url.pathname.startsWith('/api/projects/')){const identityEpoch=await hasSession(request,env)?readCookie(request,cookieName).split('.')[1]:null;return privateWorkspace(request,env,{identityEpoch});}
    if (['GET','HEAD'].includes(request.method) && url.pathname === '/.well-known/hb-product.json') return env.ASSETS.fetch(request);
    if (['GET','HEAD'].includes(request.method) && ['/manifest.webmanifest','/app-icon-192.png','/app-icon-512.png','/robots.txt','/sitemap.xml'].includes(url.pathname)) return publicUIResponse(await env.ASSETS.fetch(request));
    if (['GET', 'HEAD'].includes(request.method)) {
      if (url.pathname === '/') {
        return publicUIResponse(await env.ASSETS.fetch(new Request(new URL('/studio-assets/', url), request)));
      }
      if(publicStudyFilms.has(url.pathname))return env.ASSETS.fetch(request);
      if(publicCinemaAssets.has(url.pathname))return publicUIResponse(await env.ASSETS.fetch(request));
      if (['/studio-assets/studio.css', '/studio-assets/studio.js', '/studio-assets/reader-copilot.js', '/studio-assets/product-controls.js', '/studio-assets/product-controls.css'].includes(url.pathname)) {
        return publicUIResponse(await env.ASSETS.fetch(request));
      }
    }
    if (request.method === 'GET') {
      if (url.pathname === '/studio' || url.pathname === '/studio/') {
        if(await hasSession(request,env))return redirect('/reader/#studio');
        const previous=await guestExpiry(request,env);
        if(previous!==null)return redirect(previous>Date.now()?'/reader/#studio':'/register');
        if(!env.BIBLE_SESSION_SECRET)return landing('register','Guest access is temporarily unavailable.',503);
        return guestStudioEntry();
      }
      if (url.pathname === '/register') {
        const pending=await readChallenge(request,env);if(pending?.intent==='register'&&!url.searchParams.has('fresh'))return landing('register','Your existing email-code step is still open.',200,true);
        if (await hasSession(request, env)) return redirect('/reader/');
        const expires = await guestExpiry(request, env);
        const expired = expires !== null && expires <= Date.now();
        return landing('register', expired ? 'Your four-minute trial ended. Create an account or sign in to continue.' : '', 200, false, undefined, !expired);
      }
      if(url.pathname==='/account'){if(await hasSession(request,env)&&await workspaceOwner(request,env))return accountPage();const pending=await readChallenge(request,env);return landing(pending?.intent||'login',pending?'Your existing email-code step is still open.':'',200,Boolean(pending));}
      if(url.pathname==='/reset-password'){const pending=await readChallenge(request,env);return landing('reset',pending?.intent==='reset'&&!url.searchParams.has('fresh')?'Your existing email-code step is still open.':'',200,pending?.intent==='reset'&&!url.searchParams.has('fresh'));}
      if (url.pathname === '/sign-in') {const pending=await readChallenge(request,env);return landing('login',pending?.intent==='login'&&!url.searchParams.has('fresh')?'Your existing email-code step is still open.':url.searchParams.get('recovered')==='1'?'Password reset. Sign in with your new product password and a fresh email code.':'',200,pending?.intent==='login'&&!url.searchParams.has('fresh'));}
    }

    if (url.pathname === '/try' && request.method === 'POST') {
      if (request.headers.get('Origin') !== url.origin) return new Response(null, { status: 403 });
      if (await hasSession(request, env)) return redirect('/reader/');
      if (!env.BIBLE_SESSION_SECRET) return landing('register', 'Guest access is temporarily unavailable.', 503);
      const previousExpiry = await guestExpiry(request, env);
      if (previousExpiry !== null) return redirect(previousExpiry > Date.now() ? '/reader/' : '/register');
      const expiry = Date.now() + guestDurationMs;
      const payload = `${expiry}.${crypto.randomUUID()}`;
      const mac = await crypto.subtle.sign('HMAC', await key(env), encoder.encode('guest:' + payload));
      return redirect('/reader/', [namedCookie(guestCookie, `${payload}.${hex(mac)}`, guestCookieAge)]);
    }

    if (['/session', '/verify-email'].includes(url.pathname) && request.method === 'POST') {
      if (request.headers.get('Origin') !== url.origin) return new Response(null, { status: 403 });
      return authenticate(request, env, url.pathname === '/verify-email');
    }

    if (url.pathname === '/sign-out' && request.method === 'POST') {
      if (request.headers.get('Origin') !== url.origin) return new Response(null, { status: 403 });
      const revoked=await revokeWorkspaceSession(request,env);
      return redirect(revoked?'/#signed-out':'/?remote-signout=pending#signed-out', [cookie('', 0), namedCookie(challengeName, '', 0), clearIdentityCookie()]);
    }

    if (
      ['GET', 'HEAD'].includes(request.method) &&
      /^\/reader\/(?:index\.html|source-rights(?:\.html)?|reader-language-(?:views|genesis-1)\.js|reader-copilot\.js|reader-version-store\.js|(?:versions|ai-edition)\/[A-Z0-9]{3}\.json|ai-edition\/NOTICE\.txt|extra-editions\/[a-z0-9-]+\/(?:[A-Z0-9]{3}\.json|NOTICE\.txt)|(?:Joshua|Judges|Ruth|1%20Samuel|2%20Samuel|1%20Kings|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|1%20Corinthians|2%20Corinthians|Galatians|Ephesians|Philippians|Colossians|1%20Thessalonians|2%20Thessalonians|1%20Timothy|2%20Timothy|Titus|Philemon|Hebrews|James|1%20Peter|2%20Peter|1%20John|2%20John|3%20John|Jude|Revelation)\/(?:chapter-\d+|render-verse)\.js)?$/.test(url.pathname)
    ) {
      const signedIn = await hasSession(request, env);
      const expires = signedIn ? null : await guestExpiry(request, env);
      if (!signedIn && (expires === null || expires <= Date.now())) {
        return url.pathname === '/reader/' ? redirect('/') : new Response(null, { status: 401, headers: { 'Cache-Control': 'no-store' } });
      }
      if (url.pathname === '/reader/index.html') return redirect('/reader/');
      const response = await env.ASSETS.fetch(request);
      const headers = new Headers(response.headers);
      headers.set('Cache-Control', 'private, no-store');
      headers.set('Cloudflare-CDN-Cache-Control','no-store');
      headers.set('X-Content-Type-Options', 'nosniff');
      if (!signedIn && expires <= Date.now()) {
        return url.pathname === '/reader/' ? redirect('/') : new Response(null, { status: 401, headers });
      }
      const reader = new Response(response.body, { status: response.status, headers });
      if (!signedIn && request.method === 'GET' && url.pathname === '/reader/' && reader.ok) {
        return guestReader(reader, expires - Date.now(),readCookie(request,guestCookie).split('.')[1]);
      }
      if(request.method==='GET'&&url.pathname==='/reader/'&&reader.ok){const owner=await workspaceOwner(request,env)||'legacy-'+readCookie(request,cookieName).split('.')[1];return new HTMLRewriter().on('head',{element(head){head.prepend(readerScopeScript(owner,readCookie(request,cookieName).split('.')[1]),{html:true})}}).transform(reader);}
      return reader;
    }

    return new Response(null, { status: 404 });
  }
};

async function guestExpiry(request, env) {
  if (!env.BIBLE_SESSION_SECRET) return null;
  const value = readCookie(request, guestCookie);
  if (!value || !/^\d{13}\.[0-9a-f-]{36}\.[0-9a-f]{64}$/.test(value)) return null;
  const [expires, id, mac] = value.split('.');
  const valid = await crypto.subtle.verify('HMAC', await key(env), hexBytes(mac), encoder.encode(`guest:${expires}.${id}`));
  return valid ? Number(expires) : null;
}

function guestReader(response, milliseconds, guestEpoch) {
  const script = `<script>(() => {
    const duration = ${Math.max(0, milliseconds)};
    const wallDeadline = Date.now() + duration;
    const monotonicDeadline = performance.now() + duration;
    function checkTrial() {
      const remaining = Math.min(wallDeadline - Date.now(), monotonicDeadline - performance.now());
      if (remaining > 0) {
        const seconds = Math.ceil(remaining / 1000);
        const clock = document.getElementById('adigunbible-trial-clock');
        if (clock) clock.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
        return;
      }
      window.stop();
      document.documentElement.replaceChildren();
      window.location.replace('/');
    }
    setTimeout(checkTrial, duration);
    setInterval(checkTrial, 250);
    document.addEventListener('visibilitychange', checkTrial);
    window.addEventListener('pageshow', checkTrial);
    window.addEventListener('focus', checkTrial);
  })()</script>`;
  return new HTMLRewriter()
    .on('head', { element(head) { head.prepend(readerScopeScript(null,guestEpoch)+script, { html: true }); } })
    .on('body', { element(body) {
      body.prepend('<aside aria-label="Guest access" style="padding:0.65rem 1rem;background:#1f2937;color:#fff;font:1rem system-ui">Guest access · <span id="adigunbible-trial-clock">4:00</span> remaining · <a style="color:#f9d477" href="/register">Create account</a> · <a style="color:#f9d477" href="/sign-in">Sign in</a></aside>', { html: true });
    } })
    .on('form[action="/sign-out"]', { element(form) { form.remove(); } })
    .transform(response);
}

async function authenticate(request, env, verify) {
  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY || !env.BIBLE_SESSION_SECRET ||
      !env.BIBLE_ACTIVATION_SECRET || !env.AUTH_LIMITER) {
    return landing('register', 'Account service is temporarily unavailable.', 503);
  }

  const rate = await env.AUTH_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
  if (!rate.success) {const pending=await readChallenge(request,env);return landing(pending?.intent==='login'?'login':'register','Too many requests. The server has not supplied an exact retry time.',429,verify&&Boolean(pending));}
  let form;
  try {
    form = await request.formData();
  } catch {
    return landing('register', 'Invalid account form.', 400);
  }
  const intent = form.get('intent');
  if (!['login', 'register','reset'].includes(intent)) return landing('register', 'Invalid account form.', 400);

  try {
    if (!verify) {
      const email = typeof form.get('email') === 'string' ? form.get('email').trim().toLowerCase() : '';
      const password = form.get('password');
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return landing(intent, 'Enter a valid email address.', 400);
      }
      if (typeof password !== 'string' || password.length < 12 || password.length > 256) {
        return landing(intent, 'Enter a password between 12 and 256 characters.', 400);
      }
      const emailKey = hex(await crypto.subtle.sign('HMAC', await key(env), encoder.encode('limit:' + email)));
      if (!(await env.AUTH_LIMITER.limit({ key: emailKey })).success) {
        return landing(intent, 'Please wait before trying again.', 429);
      }
      const passwordProof = await productPasswordProof(env, email, password);
      if (intent === 'login' && !await bibleAccount(env, 'password_sign_in', { email_address: email, password_proof: passwordProof })) {
        return landing('login', 'Check your AdigunBible email and password, or create an account first.', 401);
      }
      const response = await providerRequest(env, '/auth/v1/otp', { email, create_user: intent === 'register' });
      if (response.status === 429) return providerRetry(landing(intent, 'The email service is temporarily limiting requests. Retry when eligible.', 429),response);
      if (!response.ok) return landing(intent, 'Could not send a code. Please try again.', 503);
      const challenge = await makeChallenge(env, email, passwordProof, intent);
      return redirect(intent==='register'?'/register':intent==='reset'?'/reset-password':'/sign-in',[namedCookie(challengeName, challenge, challengeSeconds)]);
    }

    const challenge = await readChallenge(request, env);
    if (!challenge || challenge.intent !== intent) return landing(intent, 'Request a new email code.', 400);
    const token = form.get('code');
    if (typeof token !== 'string' || !/^\d{6,10}$/.test(token)) {
      return landing(intent, 'Enter the numeric code from your email.', 400, true);
    }
    const response = await providerRequest(env, '/auth/v1/verify', { email: challenge.email, token, type: 'email' });
    if (response.status === 429) return providerRetry(landing(intent, 'The email service is temporarily limiting verification. Keep this code step open.', 429, true),response);
    if (response.status >= 500) return landing(intent, 'Code verification is temporarily unavailable.', 503, true);
    if (!response.ok) return landing(intent, 'That code is incorrect or expired.', 401, true);
    const auth = await response.json();
    if (!auth?.access_token || !auth.user?.email_confirmed_at || auth.user.is_anonymous ||
        auth.user.email?.toLowerCase() !== challenge.email || !Number.isFinite(auth.expires_in) || auth.expires_in < 1) {
      return landing(intent, 'Code verification is temporarily unavailable.', 503, true);
    }

    const credentials = { email_address: challenge.email, password_proof: challenge.passwordProof };
    const clearChallenge = namedCookie(challengeName, '', 0);
    if (intent === 'register') {
      const account = await bibleAccount(env, 'activate_password_account', credentials, auth.access_token);
      if (!account) return landing('login', 'This email could not be activated. If you already registered, sign in.', 409, false, clearChallenge);
      return landing('login', 'Your AdigunBible account is active. Sign in with your AdigunBible password.', 200, false, clearChallenge);
    }
    if(intent==='reset'){
      if(!await bibleAccount(env,'reset_password_account',credentials,auth.access_token))return landing('reset','Password could not be reset. Request a fresh recovery code.',409,false,clearChallenge);
      return redirect('/sign-in?recovered=1#signed-out',[clearChallenge,cookie('',0),clearIdentityCookie()]);
    }
    if (!await bibleAccount(env, 'password_sign_in', credentials)) {
      return landing('login', 'Check your AdigunBible email and password.', 401, false, clearChallenge);
    }
    if(env.PRIVATE_PROJECTS_ENABLED==='true'&&env.PRODUCT_ACCOUNT_PREFIX==='adigunbible'&&!await bibleAccount(env,'create_workspace_session',credentials,auth.access_token))return landing('login','Verified product session could not be established. Request a fresh sign-in code.',503,false,clearChallenge);
    const ttl = Math.floor(Math.min(sessionSeconds, auth.expires_in));
    const payload = `${Math.floor(Date.now() / 1000) + ttl}.${crypto.randomUUID()}`;
    const signature = await crypto.subtle.sign('HMAC', await key(env), encoder.encode(payload));
    return redirect('/reader/', [cookie(`${payload}.${hex(signature)}`, ttl), clearChallenge, await makeIdentityCookie(env,auth,ttl)]);
  } catch {
    return landing(intent, 'Account service is temporarily unavailable.', 503, verify);
  }
}

function providerRequest(env, path, body, authorization) {
  const headers = { apikey: env.SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' };
  if (authorization) headers.Authorization = 'Bearer ' + authorization;
  return fetch(new URL(path, env.SUPABASE_URL), {
    method: 'POST', headers, body: JSON.stringify(body), signal: AbortSignal.timeout(10000)
  });
}

async function bibleAccount(env, operation, body, accessToken) {
  const prefix = env.PRODUCT_ACCOUNT_PREFIX;
  if (!['adigunbible', 'adigunbible_preview'].includes(prefix)) throw new Error('Product accounts are unavailable');
  const response = await providerRequest(env, `/rest/v1/rpc/${prefix}_${operation}`, {
    ...body, activation_proof: env.BIBLE_ACTIVATION_SECRET
  }, accessToken);
  if (!response.ok) throw new Error('Product accounts are unavailable');
  const result = await response.json();
  if (typeof result !== 'boolean') throw new Error('Malformed product account response');
  return result;
}

async function productPasswordProof(env, email, password) {
  const scopedKey = await crypto.subtle.importKey('raw', encoder.encode('adigunbible-password-pepper:' + env.BIBLE_SESSION_SECRET),
    {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', scopedKey, encoder.encode(JSON.stringify([email, password]))));
}

async function challengeKey(env) {
  const material = await crypto.subtle.digest('SHA-256', encoder.encode('adigunbible-password-challenge:' + env.BIBLE_SESSION_SECRET));
  return crypto.subtle.importKey('raw', material, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

async function makeChallenge(env, email, passwordProof, intent) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = encoder.encode(JSON.stringify({email, passwordProof, intent, expires: Date.now() + challengeSeconds * 1000}));
  const sealed = await crypto.subtle.encrypt({name: 'AES-GCM', iv}, await challengeKey(env), data);
  return `${hex(iv)}.${hex(sealed)}`;
}

async function readChallenge(request, env) {
  const value = readCookie(request, challengeName);
  if (!value || !/^[0-9a-f]{24}\.[0-9a-f]{2,2048}$/.test(value)) return null;
  const [iv, sealed] = value.split('.');
  try {
    const data = await crypto.subtle.decrypt({name: 'AES-GCM', iv: hexBytes(iv)}, await challengeKey(env), hexBytes(sealed));
    const challenge = JSON.parse(new TextDecoder().decode(data));
    return challenge.expires > Date.now() ? challenge : null;
  } catch {
    return null;
  }
}

function readCookie(request, name) {
  return request.headers.get('Cookie')?.split(';').map(part => part.trim())
    .find(part => part.startsWith(name + '='))?.slice(name.length + 1);
}

function hexBytes(mac) {
  return Uint8Array.from(mac.match(/../g), pair => parseInt(pair, 16));
}

async function hasSession(request, env) {
  if (!env.BIBLE_SESSION_SECRET) return false;
  const value = readCookie(request, cookieName);
  if (!value || !/^\d{10}\.[0-9a-f-]{36}\.[0-9a-f]{64}$/.test(value)) return false;
  const [expires, id, mac] = value.split('.');
  if (Number(expires) <= Math.floor(Date.now() / 1000)) return false;
  const signature = hexBytes(mac);
  return crypto.subtle.verify('HMAC', await key(env), signature, encoder.encode(`${expires}.${id}`));
}

function key(env) {
  return crypto.subtle.importKey('raw', encoder.encode('adigunbible-password:' + env.BIBLE_SESSION_SECRET),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

function hex(buffer) {
  return Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, '0')).join('');
}

function cookie(value, age) {
  return namedCookie(cookieName, value, age);
}

function namedCookie(name, value, age) {
  return `${name}=${value}; Path=/; Max-Age=${age}; Secure; HttpOnly; SameSite=Lax`;
}

function redirect(location, sessionCookies = []) {
  const headers = new Headers({ Location: location, 'Cache-Control': 'no-store' });
  for (const value of sessionCookies) headers.append('Set-Cookie', value);
  return new Response(null, { status: 303, headers });
}

function landing(intent = 'register', message = '', status = 200, verify = false, setCookie, offerGuest = false) {
  const registration = intent === 'register',recovery=intent==='reset';
  const action = registration ? 'Create account' : recovery?'Reset password':'Sign in';
  const help = registration
    ? 'Already have an account? <a href="/sign-in">Sign in</a>'
    : recovery?'Remembered your password? <a href="/sign-in">Sign in</a>':'New to AdigunBible? <a href="/register">Create account</a> · <a href="/reset-password">Reset password</a>';
  const headers = new Headers({
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'Cloudflare-CDN-Cache-Control':'no-store',
    'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'self'",
    'X-Content-Type-Options': 'nosniff'
  });
  if (setCookie) headers.set('Set-Cookie', setCookie);
  const form = verify
    ? `<form method="post" action="/verify-email"><label>Email code<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10" required></label><button name="intent" value="${intent}">Verify code</button></form><p>Didn't get a code? <a href="${registration ? '/register?fresh=1' : recovery?'/reset-password?fresh=1':'/sign-in?fresh=1'}">Request another</a></p>`
    : `<form method="post" action="/session"><label>Email<input type="email" name="email" required autocomplete="email" maxlength="254"></label><label>AdigunBible password<input type="password" name="password" minlength="12" maxlength="256" autocomplete="${registration||recovery ? 'new-password' : 'current-password'}" required></label><button name="intent" value="${intent}">${action}</button></form><p>${help}</p>`;
  const instruction = verify ? 'Enter the one-time code from your email.' : registration ? 'Choose a separate password for AdigunBible. We’ll email you a code to activate your account.' : recovery?'Choose a new AdigunBible password. Verify a fresh email code before it changes.':'Enter your AdigunBible password. We’ll then email you a fresh sign-in code.';
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AdigunBible</title>
${BRAND_CONTROL_HEAD}<style>${BRAND_CSS}body{margin:0;background:#111827;color:#f8fafc;font:1rem system-ui}main{box-sizing:border-box;width:min(420px,calc(100% - 24px));margin:24px auto;padding:24px;border:1px solid #354354;border-radius:20px;background:#102034}h1{color:#f9d477;font-size:1.15rem;margin:0}body.hb-account-embedded>header,body.hb-account-embedded>footer,body.hb-account-embedded>.hb-interface-controls{display:none}body.hb-account-embedded .hb-account-close{display:none}body.hb-account-embedded main{width:100%;margin:0;border:0;border-radius:0}main>a.hb-account-close{display:block;text-align:right}html[data-hb-theme=light] main{background:#fff;color:#142033}html[data-hb-theme=light] main h1,html[data-hb-theme=light] main a{color:#775500}input{min-width:0;width:100%;box-sizing:border-box}p{line-height:1.65}form{display:grid;gap:.8rem;margin-top:2rem}input,button{font:inherit;padding:.7rem;border-radius:.4rem}button{background:#f9d477;color:#111827;border:0;cursor:pointer}label{display:grid;gap:.35rem}a{color:#f9d477}</style></head>
<body>${BRAND_HEADER}<main><a class="hb-account-close" href="/">Close ×</a><h1>AdigunBible · Account</h1><h2>${action}</h2><p>${instruction}</p>${message ? `<p role="status">${message}</p>` : ''}${form}${offerGuest ? '<form method="post" action="/try"><button>Try the reader for four minutes</button></form>' : ''}</main>${BRAND_FOOTER}</body></html>`, { status, headers });
}

function publicUIResponse(response){const headers=new Headers(response.headers);headers.set('Cache-Control','no-store');headers.set('Cloudflare-CDN-Cache-Control','no-store');headers.set('X-Content-Type-Options','nosniff');headers.set('Referrer-Policy','strict-origin-when-cross-origin');headers.set('Strict-Transport-Security','max-age=31536000');return new Response(response.body,{status:response.status,statusText:response.statusText,headers});}

function guestStudioEntry(){
 const body='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Open AdigunBible Studio</title>'+BRAND_CONTROL_HEAD+'<style>'+BRAND_CSS+'body{margin:0;min-height:100dvh;display:grid;grid-template-rows:auto 1fr auto;background:#0b1420;color:#eef7fa;font:16px/1.6 system-ui}main{align-self:center;justify-self:center;max-width:38rem;padding:24px}button{padding:12px 18px;font:inherit;border:1px solid #35d4e5;border-radius:8px;background:#102234;color:#eef7fa}</style></head><body>'+BRAND_HEADER+'<main><h1>Opening your reading Studio</h1><p>Your four-minute guest session begins when the Studio opens. Sign in or create an account to continue afterwards.</p><form id="studio-entry" method="post" action="/try"><button type="submit">Open reading Studio</button></form></main>'+BRAND_FOOTER+'<script>document.getElementById("studio-entry").requestSubmit();</script></body></html>';
 return new Response(body,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Cloudflare-CDN-Cache-Control':'no-store'}});
}

function providerRetry(response,upstream){const value=upstream.headers.get('Retry-After');const headers=new Headers(response.headers);if(value&&(/^[0-9]{1,6}$/.test(value)||Number.isFinite(Date.parse(value))))headers.set('Retry-After',value);return new Response(response.body,{status:response.status,headers})}
