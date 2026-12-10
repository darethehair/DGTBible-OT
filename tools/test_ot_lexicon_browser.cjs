const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({serviceWorkers:'block',viewport:{width:1200,height:900}});
  await page.goto('http://localhost:8765/');
  await page.locator('#reader-controls').waitFor({state:'visible'});
  await page.locator('#passage-query').fill('Genesis 1:1');await page.locator('#find-passage').click();
  await page.locator('#reading-mode').selectOption('parallel');
  const box=page.locator('#quickWordInfo');
  for(const tr of ['mt','lxx']){
   const section=page.locator('.study-card:not([hidden]) section[data-tradition="'+tr+'"]:not([hidden])').first();
   let found=false;
   for(const word of await section.locator('.layer-original button[data-token]').all()){
    await word.click();
    const matching=box.locator('.word-lexicon[data-match]');
    try{await matching.first().waitFor({timeout:2000})}catch{}
    if(await matching.count()){
     assert.ok(await matching.locator('.lexicon-meaning').count());
     if(tr==='mt'){assert.equal(await matching.locator('.lexicon-definition').count(),0);assert.ok(await box.locator('a[href^="https://biblehub.com/hebrew/"]').count())}
     else {assert.ok(await matching.locator('.lexicon-definition').count());assert.match(await matching.innerText(),/headword match/i)}
     found=true;
    }
    await box.getByRole('button',{name:'Close',exact:true}).click();
    if(found)break;
   }
   assert.ok(found,'Dictionary lookup missing for '+tr);
  }
  console.log('OT Hebrew glosses, Greek full entries and external references verified');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
