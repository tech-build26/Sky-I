const {chromium}=require('C:/Users/ISHE-GAMING/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const root='docs/design/skyi-contact-page-20261029/';
const origin=process.argv[2]||'http://localhost:3006';
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const errors=[],records=[],mapResponses=[];
 const context=await browser.newContext({viewport:{width:1440,height:1000}});
 const page=await context.newPage();
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.url().startsWith('https://maps.google.com/maps?')||r.url().startsWith('https://www.google.com/maps/embed')) mapResponses.push({url:r.url(),status:r.status()});});
 await page.goto(origin+'/contact/',{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 await pause(1600);
 assert.equal(await page.locator('h1').count(),1);
 assert.equal(await page.locator('#skyi-desktop-nav a[aria-current=page]').innerText(),'Contact');
 if(!process.argv.includes('--interactions-only')) for(const [width,height] of [[320,740],[390,844],[768,1024],[844,390],[1024,768],[1440,1000],[1920,1080]]){
  await page.setViewportSize({width,height});
  await page.evaluate(()=>scrollTo(0,0));await pause(100);
  for(const section of ['#opening','#contact','#offices','#contact-questions','#skyi-footer']){
   await page.locator(section).scrollIntoViewIfNeeded();await pause(1500);
   const layout=await page.evaluate(selector=>{const section=document.querySelector(selector);return {width:innerWidth,height:innerHeight,section:selector,scrollWidth:document.documentElement.scrollWidth,padding:getComputedStyle(section).padding,visibleHeading:[...section.querySelectorAll('h1,h2')].map(n=>({text:n.textContent,opacity:getComputedStyle(n).opacity})),elements:[...section.querySelectorAll('input:not([name=Website]),select,textarea,summary,iframe')].filter(n=>n.getClientRects().length&&n.getBoundingClientRect().top<innerHeight&&n.getBoundingClientRect().bottom>0).map(n=>({tag:n.tagName,left:Math.round(n.getBoundingClientRect().left),right:Math.round(n.getBoundingClientRect().right),width:Math.round(n.getBoundingClientRect().width)}))}},section);
   assert.ok(layout.scrollWidth<=width+1,JSON.stringify(layout));
   assert.ok(layout.elements.every(n=>n.left>=-1&&n.right<=width+1),JSON.stringify(layout));
   records.push(layout);
  }
  await page.locator('#offices').scrollIntoViewIfNeeded();await pause(200);
  await page.locator('[data-office=emalahleni]>summary').click();await pause(1400);
  assert.equal(await page.locator('[data-office=midrand]').getAttribute('open'),null);
  assert.equal(await page.locator('[data-office=emalahleni] iframe').isVisible(),true);
  assert.equal(await page.locator('[data-office=midrand] iframe').isVisible(),false);
  const map=await page.locator('[data-office=emalahleni] iframe').boundingBox();
  assert.ok(map.x>=0&&map.x+map.width<=width+1,'regional map fits '+width);
  await page.locator('[data-office=midrand]>summary').click();await pause(250);
 }
 if(records.length)fs.writeFileSync(root+'layout-checks.json',JSON.stringify({origin,records},null,2));
 // Native keyboard office controls and questions; no simulated map UI.
 await page.setViewportSize({width:1440,height:1000});
 await page.locator('[data-office=emalahleni]>summary').focus();await page.keyboard.press('Enter');await pause(1500);
 assert.notEqual(await page.locator('[data-office=emalahleni]').getAttribute('open'),null);
 assert.equal(await page.locator('[data-office=midrand]').getAttribute('open'),null);
 await page.locator('[data-office=midrand]>summary').focus();await page.keyboard.press('Space');await pause(1000);
 for(const summary of await page.locator('#contact-questions summary').all()){
  await summary.focus();await page.keyboard.press('Enter');await pause(200);assert.ok(await summary.locator('..').locator('p').isVisible());await page.keyboard.press('Space');
 }
 // Actual unconfigured fallback: capture the requested draft without invoking mail.
 await page.locator('input[name=Name]').fill('Website review');
 await page.locator('input[name=Email]').fill('review@example.com');
 await page.locator('textarea[name=Message]').fill('Draft verification only. No mail sent.');
 await page.evaluate(()=>{const click=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.href.startsWith('mailto:'))window.reviewDraft=this.href;else click.call(this);};});
 await page.getByRole('button',{name:'Prepare email draft',exact:true}).click();
 const draft=await page.evaluate(()=>window.reviewDraft);
 assert.ok(draft.startsWith('mailto:info@ropeaccess.co.za,reception@ropeaccess.co.za?'));
 assert.ok(decodeURIComponent(draft).includes('Draft verification only. No mail sent.'));
 assert.match(await page.locator('form[aria-label="Sky I enquiry"] [role=status]').innerText(),/has not sent/);
 assert.equal(await page.locator('textarea').inputValue(),'Draft verification only. No mail sent.');
 // Mock sending checks UI states only; no request reaches the real mail endpoint.
 const mock=await context.newPage();let posts=0;
 await mock.route('**/api/enquiry/',async route=>{
  if(route.request().method()==='GET')return route.fulfill({json:{available:true}});
  posts++;await pause(350);
  return posts===1?route.fulfill({status:400,json:{message:'Please check your email.',errors:{email:'Check this email address.'}}}):posts===2?route.fulfill({status:502,json:{message:'Delivery could not be confirmed. Your details are kept below.'}}):route.fulfill({json:{message:'Your enquiry has been accepted for delivery to both the information and reception teams.'}});
 });
 await mock.goto(origin+'/contact/#contact');
 await mock.locator('input[name=Name]').fill('Mock review');await mock.locator('input[name=Email]').fill('review@example.com');await mock.locator('textarea').fill('Mocked UI verification only.');
 const send=mock.getByRole('button',{name:'Send enquiry',exact:true});await send.click();
 assert.equal(await mock.locator('form[aria-busy=true]').count(),1);
 await mock.waitForSelector('#enquiry-email-error');assert.equal(await mock.locator('input[name=Email]').evaluate(n=>document.activeElement===n),true);
 await mock.locator('input[name=Email]').fill('retry@example.com');await send.click();await mock.waitForFunction(()=>document.querySelector('form [role=status]').textContent.includes('could not be confirmed'));
 assert.equal(await mock.locator('textarea').inputValue(),'Mocked UI verification only.');
 await send.click();await mock.waitForFunction(()=>document.querySelector('form [role=status]').textContent.includes('accepted for delivery'));
 assert.equal(posts,3);await mock.close();
 // Service selection changes useful guidance.
 await page.locator('select[name=Service]').selectOption({label:'Window washing'});
 assert.match(await page.locator('[aria-live=polite]').innerText(),/glazing/);
 // Mobile menu isolation, Escape and active page identity.
 await page.setViewportSize({width:390,height:844});
 const menu=page.getByRole('button',{name:/^Menu/});await menu.click();await pause(400);
 assert.equal(await page.locator('#skyi-main').evaluate(n=>n.inert),true);
 assert.equal((await page.locator('#skyi-menu a[aria-current=page]').innerText()).replace(/\s/g,''),'Contact↗');
 await page.keyboard.press('Escape');await pause(300);
 assert.equal(await page.locator('#skyi-main').evaluate(n=>n.inert),false);
 assert.equal(await menu.evaluate(n=>n===document.activeElement),true);
 // Service links, native planning and washing worksheet preserve actual values.
 await page.goto(origin+'/services/internal-inspections/');
 await page.locator('a[href="/contact/?service=internal-inspections#contact"]').first().click();
 await page.waitForURL('**/contact/?service=internal-inspections#contact');
 await page.waitForFunction(()=>document.querySelector('select[name=Service]')?.value==='Internal inspections');
 await page.goBack();assert.ok(page.url().includes('/services/internal-inspections/'));
 await page.goto(origin+'/home/#safety');
 await page.locator('#safety input[name=view][value="Outside a structure"]').check({force:true});
 await page.locator('#safety input[name=conditions][value="Planned downtime"]').check({force:true});
 await page.locator('#safety input[name=evidence][value="Discuss thermal"]').check({force:true});
 await page.locator('#safety button[type=submit]').click();await page.waitForURL('**/contact/?**');
 await page.waitForFunction(()=>document.querySelector('textarea')?.value.includes('Discuss thermal'));
 const planning=await page.locator('textarea').inputValue();assert.match(planning,/Outside a structure/);assert.match(planning,/Planned downtime/);
 await page.reload();await page.waitForFunction(()=>document.querySelector('textarea')?.value.includes('Discuss thermal'));
 await page.goBack();assert.ok(page.url().includes('/home/#safety'));
 await page.goForward();assert.ok(page.url().includes('/contact/'));
 await page.goto(origin+'/services/window-washing/');
 await page.locator('select[name=glazing]').selectOption({index:1});
 await page.locator('select[name=surroundings]').selectOption({index:2});
 await page.locator('select[name=frequency]').selectOption({index:1});
 await page.locator('form[action="/contact/#contact"] button').click();await page.waitForURL('**/contact/?**');
 await page.waitForFunction(()=>document.querySelector('textarea')?.value.includes('Window washing enquiry'));
 assert.equal(await page.locator('select[name=Service]').inputValue(),'Window washing');
 const washing=await page.locator('textarea').inputValue();
 // Existing hash bookmarks replace their history entry and retain context.
 for(const hash of ['#contact','#enquiry-privacy']){
  await page.goto(origin+'/home/'+hash);await page.waitForURL('**/contact/'+hash);await pause(500);
  assert.equal(new URL(page.url()).pathname,'/contact/');
 }
 await page.goto(origin+'/home/?service=window-washing&glazing=Exterior+windows&surroundings=An+occupied+building&frequency=A+one-off+clean#contact');
 await page.waitForURL('**/contact/?**');await page.waitForFunction(()=>document.querySelector('textarea')?.value.includes('Window washing enquiry'));
 // Final screenshots after scrolling settles every finite entrance.
 await page.goto(origin+'/contact/');await page.setViewportSize({width:1440,height:1000});await pause(1500);
 for(let y=0;y<await page.evaluate(()=>document.body.scrollHeight);y+=600){await page.evaluate(y=>scrollTo(0,y),y);await pause(1450);}
 await page.evaluate(()=>scrollTo(0,0));await pause(300);await page.screenshot({path:root+'desktop.png',fullPage:true});
 await page.locator('#offices').scrollIntoViewIfNeeded();await pause(700);await page.screenshot({path:root+'desktop-map.png'});
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>scrollTo(0,0));await pause(500);await page.screenshot({path:root+'phone-hero.png'});
 await page.locator('#contact').scrollIntoViewIfNeeded();await pause(1500);await page.screenshot({path:root+'phone-form.png'});
 await page.locator('#offices').scrollIntoViewIfNeeded();await pause(1500);await page.screenshot({path:root+'phone-map.png'});
 // Reduced motion and script-disabled office switching remain native.
 const reduced=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});const rp=await reduced.newPage();
 await rp.goto(origin+'/contact/');await pause(500);assert.equal(await rp.locator('[data-motion]').getAttribute('data-motion'),'paused');
 assert.equal(await rp.locator('[data-skyi-reveal][data-scroll-state=waiting]').count(),0);
 await reduced.close();
 const staticContext=await browser.newContext({viewport:{width:320,height:740},javaScriptEnabled:false});const sp=await staticContext.newPage();
 await sp.goto(origin+'/contact/');
 assert.ok(await sp.locator('nav[aria-label=Breadcrumb]').evaluate(n=>n.getBoundingClientRect().top>=220),'no-JS navigation clearance');
 assert.equal(await sp.locator('form[aria-label="Sky I enquiry"]').isVisible(),false);
 assert.ok(await sp.locator('noscript a[href^="mailto:"]').isVisible());
 await sp.locator('[data-office=emalahleni]>summary').click();assert.ok(await sp.locator('[data-office=emalahleni] iframe').isVisible());
 assert.equal(await sp.locator('[data-office=midrand] iframe').isVisible(),false);
 await sp.goto(origin+'/home/#safety');await sp.locator('#safety input[name=view][value="Outside a structure"]').check({force:true});await sp.locator('#safety button').click();
 assert.equal(new URL(sp.url()).pathname,'/contact/');assert.equal(new URL(sp.url()).searchParams.get('view'),'Outside a structure');
 await staticContext.close();
 const result={origin,records,errors,mapResponses,planning,washing,checks:{keyboard:true,menu:true,draftRecipients:true,mockedSendingErrorsAndAcceptance:true,noRealMail:true,servicePreselection:true,briefTransfer:true,backForwardRefresh:true,legacyAnchors:true,reducedMotion:true,noJavaScript:true}};
 fs.writeFileSync(root+'browser-checks.json',JSON.stringify(result,null,2));
 console.log(JSON.stringify({records:records.length,errors,mapResponses,checks:result.checks}));
 assert.equal(errors.length,0);
 await browser.close();
})().catch(error=>{console.error(error);process.exit(1)});
