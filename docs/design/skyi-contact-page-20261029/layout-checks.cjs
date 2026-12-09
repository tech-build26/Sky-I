const {chromium}=require('C:/Users/ISHE-GAMING/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs');const assert=require('node:assert/strict');
const origin=process.argv[2]||'http://localhost:3006';
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});const records=[];
 await page.goto(origin+'/contact/',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
 for(const [width,height] of [[320,740],[390,844],[768,1024],[844,390],[1024,768],[1440,1000],[1920,1080]]){
  await page.setViewportSize({width,height});
  for(const selector of ['#opening','#contact','#offices','#contact-questions','#skyi-footer']){
   await page.locator(selector).evaluate(n=>n.scrollIntoView({block:'start'}));
   const record=await page.evaluate(selector=>{const section=document.querySelector(selector);return {width:innerWidth,height:innerHeight,section:selector,scrollWidth:document.documentElement.scrollWidth,padding:getComputedStyle(section).padding,controls:[...section.querySelectorAll('input:not([name=Website]),select,textarea,summary,iframe')].filter(n=>n.getClientRects().length).map(n=>({tag:n.tagName,left:Math.round(n.getBoundingClientRect().left),right:Math.round(n.getBoundingClientRect().right)})),heroLines:[...section.querySelectorAll('h1>span,h1>em')].map(n=>({text:n.textContent,height:n.getBoundingClientRect().height,font:parseFloat(getComputedStyle(n).fontSize)}))}},selector);
   assert.ok(record.scrollWidth<=width+1,JSON.stringify(record));assert.ok(record.controls.every(n=>n.left>=-1&&n.right<=width+1),JSON.stringify(record));
   assert.ok(record.heroLines.every(n=>n.height<n.font*1.5),'one line per hero phrase '+JSON.stringify(record));records.push(record);
  }
  for(const office of ['emalahleni','midrand']){
   await page.locator(`[data-office=${office}]>summary`).click();
   const frame=page.locator(`[data-office=${office}] iframe`);assert.ok(await frame.isVisible());
   const bounds=await frame.boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=width+1);
  }
 }
 const touch=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const tp=await touch.newPage();
 await tp.goto(origin+'/contact/#offices');await tp.locator('[data-office=emalahleni]>summary').tap();assert.ok(await tp.locator('[data-office=emalahleni] iframe').isVisible());await touch.close();
 const failure=await browser.newContext({viewport:{width:320,height:740},reducedMotion:'reduce'});const fp=await failure.newPage();
 await fp.route('**/_next/image?**',route=>route.abort());await fp.route('https://maps.google.com/**',route=>route.abort());await fp.goto(origin+'/contact/');
 assert.ok(await fp.locator('h1').isVisible());assert.ok(await fp.getByRole('link',{name:'Start an enquiry'}).isVisible());
 await fp.locator('#offices').scrollIntoViewIfNeeded();assert.ok(await fp.getByRole('link',{name:/Get directions/}).isVisible());await failure.close();
 fs.writeFileSync('docs/design/skyi-contact-page-20261029/layout-checks.json',JSON.stringify({origin,reducedMotionGeometry:true,records,touchOfficeSelection:true,imageAndMapFailureLinks:true},null,2));
 console.log(JSON.stringify({records:records.length,widths:7,touch:true,failedMediaLinks:true}));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
