module.exports=async (page,base)=>{

 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const check=async()=>{
  const result=await page.evaluate(()=>[document.documentElement.lang,document.body.scrollWidth-innerWidth,document.body.innerText.match(/[ก-๙]+/g)?.slice(0,5),[...document.links].filter(a=>a.protocol==='http:'&&a.origin!==location.origin).length])
  if(result[0]!=='en'||result.slice(1).some(Boolean))errors.push([page.url(),result])
 }
 const click=async selector=>page.locator(selector).first().click({timeout:4500})
 await page.goto(base+'/product-profile')
 await page.setViewportSize({width:1280,height:820})
 await page.screenshot({path:'.dist/profile.png'})
 await click('.groupCards a')
 await page.waitForURL('**/products?group=pumps',{timeout:5000})
 await page.locator('.searchBox input').fill('ปั๊มจุ่ม')
 await click('button[lang=en]')
 await page.locator('html[lang=en]').waitFor({timeout:5000})
 const count=await page.locator('.productGrid a').count()
 await click('.productGrid a[href^="/product-1?"]')
 await page.waitForURL('**/product-1?*',{timeout:5000})
 await check()
 await page.goBack()
 await page.locator('.productGrid a').first().waitFor({timeout:4000})
 const back=page.url()
 await page.locator('.searchBox input').fill('nonsense')
 await click('.empty button')
 await page.locator('.productGrid a').nth(5).waitFor({timeout:4000})
 for(const width of [1440,1101,1024,768,390,320]){
  await page.setViewportSize({width,height:820})
  await page.screenshot({path:'.dist/catalog'+width+'.png'})
  for(const slug of (width===390||width===1440?['','about','product-profile','products','blog','article','contact?topic=product-1','air-guide','pump-guide','why-treatment',...Array.from({length:6},(_,i)=>'product-'+(i+1)),...Array.from({length:4},(_,i)=>'service-'+(i+1))]:['','products','services','contact'])){
   await page.goto(base+'/'+slug,{waitUntil:'domcontentloaded'})
   await check()
  }
  await page.goto(base+'/products')
 }
 await click('button[lang=th]')
 await page.locator('html[lang=th]').waitFor({timeout:5000})
 return {count,back,errors}
}
