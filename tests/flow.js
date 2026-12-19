module.exports=async (page,base)=>{

 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)errors.push(r.url())})
 const routes=['/','/about','/product-profile','/catalog','/services','/products','/contact','/blog','/article','/why-treatment','/pump-guide','/air-guide',...Array.from({length:6},(_,i)=>'/product-'+(i+1)),...Array.from({length:4},(_,i)=>'/service-'+(i+1))]
 const click=async selector=>page.locator(selector).first().click({timeout:4000})
 const visit=async path=>{await page.goto(base+path,{waitUntil:'domcontentloaded'})}
 const check=async()=>{
  const bad=await page.evaluate(async()=>{
   await Promise.all([...document.images].map(i=>{i.loading="eager";return i.decode().catch(()=>{})}))
   return [document.body.scrollWidth-innerWidth,...Array.from(document.links).filter(a=>a.protocol==='http:'&&a.origin!==location.origin).map(a=>a.href),...[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)].filter(Boolean)
  })
  if(bad.length)errors.push([page.url(),bad])
 }
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:820})
  await visit('/')
  await page.waitForLoadState('load')
  await page.screenshot({path:'.dist/next-'+width+'.png'})
  const nav=async path=>{
   if(width<768)await click('header button')
   await click('nav a[href="'+path+'"]')
   await page.waitForURL(base+path,{timeout:5000})
  }
  await nav('/about')
  await click('.zoom')
  await click('dialog button')
  await nav('/products')
  await click('.productGrid a[href^="/product-1?"]')
  await click('.split .btn')
  const subject=await page.locator('[name=subject]').inputValue({timeout:5000})
  if(!subject.includes('ปั๊มจุ่ม'))errors.push(subject)
  for(const [key,value] of Object.entries({name:'Test',phone:'0000000000',email:'test@example.org',message:'Demo'}))await page.locator('[name='+key+']').fill(value)
  await click('form button')
  await page.locator('#preview').waitFor({timeout:3000})
  await nav('/blog')
  await click('.posts a')
  await click('article summary')
  await nav('/contact')
  await click('[aria-controls=channels]')
  await page.keyboard.press('Escape')
  await nav('/')
  await click('.homeServices a')
  await page.waitForURL(base+'/services?service=design')
  for(const route of routes){await visit(route);await check()}
 }
 return {errors,pages:routes.length}
}
