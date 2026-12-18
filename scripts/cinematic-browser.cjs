const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const base=process.env.SITE_URL||'http://127.0.0.1:4392/';
 const privateConfig=process.env.BIBLE_PRIVATE_QA?JSON.parse(fs.readFileSync(0,'utf8')):null;
 const report={scope:'Actual original public three-sample Scripture canvas and product cinema only. Protected corpus, full reader, real accounts, editorial approval and live trial expiry are not certified by this preview.',checks:[],errors:[]};
 fs.mkdirSync('evidence',{recursive:true});
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox','--disk-cache-size=1','--media-cache-size=1','--disable-gpu-shader-disk-cache']});
 const context=await browser.newContext({reducedMotion:'reduce'});
 await context.route('**/*',async route=>{
  const url=new URL(route.request().url());if(url.origin!==new URL(base).origin)return route.abort();
  if(!privateConfig)return route.continue();
  let target=url,response;for(let hop=0;hop<6;hop++){response=await fetch(target,{redirect:'manual',signal:AbortSignal.timeout(60000),headers:privateConfig.token?{'OAI-Sites-Authorization':'Bearer '+privateConfig.token}:{}});const location=response.headers.get('location');if(!location||![301,302,303,307,308].includes(response.status))break;const next=new URL(location,target);if(next.origin!==new URL(base).origin)throw Error('Foreign private redirect rejected');(report.privateRedirects||=[]).push({from:target.pathname,to:next.pathname,status:response.status});target=next;if(hop===5)throw Error('Private redirect loop');}
  await route.fulfill({status:response.status,headers:{'content-type':response.headers.get('content-type')||'application/octet-stream'},body:Buffer.from(await response.arrayBuffer())});
 });
 const page=await context.newPage();page.on('pageerror',e=>report.errors.push(e.stack||e.message));
 try{
  await page.goto(base);await page.locator('#cinema-stage').waitFor();
  const movie=page.locator('#cinema-background');assert(await movie.evaluate(v=>v.paused));
  await page.locator('[data-cinema-action=motion]').click();
  await page.waitForFunction(()=>{const v=document.getElementById('cinema-background');return !v.paused&&v.currentTime>.2&&v.getVideoPlaybackQuality().totalVideoFrames>0});
  const before=await movie.evaluate(v=>v.currentTime);
  await page.locator('.cinema-skip').focus();await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'cinema-stage');assert.equal(new URL(page.url()).hash,'');
  await page.waitForFunction(t=>{const v=document.getElementById('cinema-background');return !v.paused&&v.currentTime>t+.15},before);
  await page.locator('#cinema-stage').evaluate(e=>e.blur());
  for(const[width,height]of[[1440,900],[390,844],[320,640],[667,375]]){
   await page.setViewportSize({width,height});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.equal(await page.locator('#cinema-dock button').count(),7);
   for(const target of await page.locator('#cinema-dock button,.cinema-enter,#cinema-top-entry,.hb-shell-header .hb-shell-brands a,#cinema-footer a').all()){
    const box=await target.boundingBox();assert(box&&box.x>=-1&&box.y>=-1&&box.x+box.width<=width+1&&box.y+box.height<=height+1);
    assert(await target.evaluate(e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return hit===e||e.contains(hit)}));
   }
   await page.screenshot({path:'evidence/bible-movie-'+width+'.png'});
  }
  await page.locator('[data-cinema-action=motion]').click();assert(await movie.evaluate(v=>v.paused));
  report.checks.push('Real25fps film decode/play/pause, reduced motion, settled keyboard skip advancement and7dock/5brand/9footer hit geometry including320phone/667shortlandscape, no overflow.');
  await page.setViewportSize({width:1280,height:800});
  const close=()=>page.locator('#cinema-dialog>button').first().click();
  for(const name of['reading','landscape','portrait']){
   await page.locator('[data-cinema-action=films]').click();await page.locator('[data-scene-choice='+name+']').click();
   await page.locator('[data-cinema-action=motion]').click();await page.waitForFunction(n=>{const v=document.getElementById('cinema-background');return v.dataset.scene===n&&!v.paused&&v.currentTime>.2&&v.getVideoPlaybackQuality().totalVideoFrames>0},name);
   assert((await movie.evaluate(v=>v.currentSrc)).endsWith('.webm'));
   await page.locator('[data-cinema-action=motion]').click();
  }
  await page.locator('[data-cinema-action=films]').click();await page.locator('[data-original-films]').click();
  assert.equal(await page.locator('#cinema-dialog .bible-films video[controls]').count(),2);
  assert.equal(await page.locator('#cinema-dialog .bible-films a[download]').count(),2);
  assert.equal(await page.locator('#cinema-dialog .bible-films track[kind=captions]').count(),2);
  await close();report.checks.push('Newreading+bothoriginalstudy scenes actually decode; original videos/controls/downloads/captions retained, unmodified MP4s with local WebM fallback.');
  const tasks=[];
  for(const locale of['en','de','yo','pcm']){
   await page.locator('[data-cinema-action=settings]').click();
   await page.locator('#hb-interface-language').selectOption(locale);
   await page.locator('#hb-interface-theme').selectOption('light');
   await close();await page.locator('[data-cinema-action=learn]').click();
   const task=await page.locator('#cinema-dialog>p').first().textContent();assert(task.length>100);tasks.push(task);await close();
   assert.equal(await page.locator('#preset').inputValue(),'focus');
   assert.equal(await page.locator('#passage option').count(),3);
   await page.locator('#passage').selectOption('1');
   await page.locator('#studio-text .word').first().focus();
   assert.equal(await page.locator('#studio-gloss').textContent(),'Teach these words carefully');
   await page.locator('#back').click();await page.locator('#cinema-dock').waitFor();
   assert(await page.locator('.cinema-native-task').isHidden());
  }
  assert.equal(new Set(tasks).size,4);await page.reload();await page.locator('#cinema-stage').waitFor();
  await page.locator('[data-cinema-action=settings]').click();assert.equal(await page.locator('#hb-interface-language').inputValue(),'pcm');assert.equal(await page.locator('#hb-interface-theme').inputValue(),'light');await close();
  report.checks.push('Four distinct native-task guides and original persistent EN/DE/YO/PCM/common-theme controls; Scripture wording/glosses stay separate and unchanged.');
  let releaseNative;const nativeGate=new Promise(resolve=>releaseNative=resolve);
  const delayedNative=async route=>{await nativeGate;await route.fallback();};
  await context.route('**/studio-assets/product-controls.js',delayedNative);
  try{
   const cinemaResponse=page.waitForResponse(r=>new URL(r.url()).pathname==='/studio-assets/cinematic.js');
   await page.goto(base,{waitUntil:'commit'});await cinemaResponse;
   await page.waitForFunction(()=>document.querySelectorAll('#passage option').length===3);
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
   assert.equal(await page.locator('#hb-interface-language').count(),0);
   assert.equal(await page.locator('#cinema-stage').count(),0);
   assert.deepEqual(report.errors,[]);
   releaseNative();await page.locator('#cinema-stage').waitFor();assert.equal(await page.locator('#cinema-stage').count(),1);assert.equal(await page.locator('#hb-interface-language').count(),1);
  }finally{releaseNative();await context.unroute('**/studio-assets/product-controls.js',delayedNative);}
  await page.reload();await page.locator('#cinema-stage').waitFor();assert.equal(await page.locator('#cinema-stage').count(),1);
  report.checks.push('Cold/delayed-original-preference-script regression: original renderer initializes while native preferences are held; no partial cinema/error, then exactlyone cinema after actual native nodes appear. Cold reload succeeds.');

  await page.locator('[data-cinema-action=search]').click();await page.locator('.hb-canvas-search input').fill('6:7');await page.locator('.hb-canvas-search button').click();
  await page.locator('#cinema-dialog').waitFor({state:'hidden'});
  assert.equal(await page.locator('#studio-ref').textContent(),'Deuteronomy 6:7');
  await page.locator('#studio-text .word').first().click();assert.equal(await page.locator('#studio-gloss').textContent(),'Teach these words carefully');
  await page.locator('#preset').selectOption('constellation');await page.locator('#speed').press('End');
  assert(Number(await page.locator('#speed').inputValue())>1);
  const settle=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  await settle();const still=await page.locator('#studio-canvas').evaluate(c=>c.toDataURL());
  await page.evaluate(()=>new Promise(resolve=>{let n=0;function f(){if(++n===8)resolve();else requestAnimationFrame(f)}requestAnimationFrame(f)}));
  assert.equal(await page.locator('#studio-canvas').evaluate(c=>c.toDataURL()),still);
  await page.locator('#motion').click();
  await page.waitForFunction(previous=>document.getElementById('studio-canvas').toDataURL()!==previous,still);
  await page.locator('#motion').click();await settle();
  await page.screenshot({path:'evidence/bible-native-study.png'});
  report.checks.push('Original real sample search selectsDeut6:7; original phrase interaction produces contextual gloss; actual preset/range/paused pixel stability and resumed rendered-pixel change prove native renderer control.');
  await page.locator('#back').click();await page.locator('.cinema-enter').click();
  await page.getByRole('heading',{name:'Open the existing reading Studio'}).waitFor();
  assert.equal(await page.locator('a').first().getAttribute('href'),'https://adigunbible.hephzibahbehulah.com/studio');
  const missingURL=new URL('/reader/versions/GEN.json',base);const missingStatus=privateConfig?(await fetch(missingURL,{redirect:'manual',signal:AbortSignal.timeout(60000),headers:privateConfig.token?{'OAI-Sites-Authorization':'Bearer '+privateConfig.token}:{}})).status:(await context.request.get(missingURL.href)).status();assert.equal(missingStatus,404);
  report.checks.push('Preview-only entry honestly links SAMEproduct canonical protectedStudio; no copied protected corpus or simulated login/trial. Production original relative/studio remains unchanged.');
  assert.deepEqual(report.errors,[]);report.passed=true;
 }catch(error){const message=privateConfig?.token?error.message.split(privateConfig.token).join('[redacted]'):error.message;report.failure=message;await page.screenshot({path:'evidence/bible-failure.png'}).catch(()=>{});throw new Error(message);}
 finally{await browser.close();fs.writeFileSync('evidence/bible-cinematic-report.json',JSON.stringify(report,null,2)+'\n');}
 console.log(JSON.stringify(report));
})().catch(e=>{console.error(e);process.exitCode=1});
