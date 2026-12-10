const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  for(const touch of [false,true]){
   const ctx=await browser.newContext({hasTouch:touch,isMobile:touch,viewport:touch?{width:390,height:844}:{width:1200,height:900}});
   const page=await ctx.newPage();await page.goto('http://localhost:8765/');
   await page.locator('#reader-controls').waitFor({state:'visible'});
   await page.locator('#reading-mode').selectOption('parallel');
   const box=page.locator('#quickWordInfo');
   for(const tr of ['mt','lxx']){
    const section=page.locator('.study-card:not([hidden]) section[data-tradition="'+tr+'"]:not([hidden])').first();
    const word=section.locator('.layer-original button[data-token]').first();
    await word.waitFor();
    if(touch){await word.tap();assert.equal(await box.isVisible(),false);assert.ok(await section.locator('button.active').count());await word.tap()}
    else{await word.hover();assert.ok(await section.locator('button.active').count());assert.equal(await box.isVisible(),false);await word.click()}
    await box.waitFor({state:'visible'});await box.locator('.word-detail-entry').first().waitFor();
    await box.getByRole('button',{name:'Close',exact:true}).click();assert.equal(await box.isVisible(),false);
    if(touch){await word.tap();assert.equal(await box.isVisible(),false);await section.locator('h2').tap();assert.equal(await box.isVisible(),false)}
    else{await word.focus();await word.press('Enter');await box.waitFor({state:'visible'});await page.keyboard.press('Escape');assert.equal(await box.isVisible(),false)}
   }
   await page.locator('#word-study summary').click();await page.locator('#pick-word').click();
   const word=page.locator('.study-card:not([hidden]) section[data-tradition="mt"] .layer-original button[data-token]').first();
   if(touch)await word.tap();else await word.click();
   assert.equal(await box.isVisible(),false);assert.ok(await page.locator('#word-query').inputValue());
   await ctx.close();
  }
  console.log('OT quick-word mouse, touch, keyboard, MT/LXX and existing word picking passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
