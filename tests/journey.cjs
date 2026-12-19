const {chromium}=require("playwright"),assert=require("node:assert/strict")
const app=require("next")({dev:false,dir:process.env.TEST_DIR||"."})
app.prepare().then(()=>require("http").createServer(app.getRequestHandler()).listen(0,"127.0.0.1",async function(){
try{
const root="http://127.0.0.1:"+this.address().port
const b=await chromium.launch({channel:"chrome"})
const p=await b.newPage({baseURL:root,viewport:{width:1440,height:800}})
p.setDefaultTimeout(5000)
await p.route("**/*",r=>r.request().url().startsWith("http")&&!r.request().url().startsWith(root)?r.abort():r.continue())
const go=async path=>p.goto(path), wait=s=>p.waitForSelector(s), click=s=>p.locator(s).first().click()
await go('/')
const locations=await p.locator('.officeMap').evaluateAll(links=>links.map(a=>[a.innerText.split('\n')[0],new URL(a.href).searchParams.get('query')]))
assert.equal(locations.length,2)
for(const [name,query] of locations)assert.equal(name.trim(),query)
assert.match(locations[0][0],/Samut Prakan/)
assert.match(locations[1][0],/Phuket/)
const ids=["design","installation","supply","maintenance"]
for(const [i,id] of ids.entries()){
 await go("/")
 await click('.homeServices a[href*="'+id+'"]')
 await wait('#serviceInfo a[href*="service-'+(i+1)+'"]')
 await p.reload()
 await wait('.serviceChoices button:nth-child('+(i+1)+')[aria-pressed=true]')
 await click('#serviceInfo a')
 await wait('[name=subject]')
 assert(await p.inputValue('[name=subject]'))
 for(const u of ['/service-'+(i+1),'/services/'+id]){
 await go(u);assert.equal(p.url(),root+'/services?service='+id)
 await wait('#menu a[href="/services"][aria-current]')
 }
}
await click('.serviceChoices button')
await p.goBack()
await wait('.serviceChoices button:last-child[aria-pressed=true]')
await p.goForward()
await wait('.serviceChoices button:first-child[aria-pressed=true]')
console.log("services passed")
for(const u of ['/catalog','/product-profile','/product-1']){
 await go(u);await wait('#menu a[href="/products"][aria-current]')
}
for(const [id,n] of [['pumps',2],['aeration',3],['control',1]]){
 await p.hover('.explore > a')
 await click('#exploreList a[href*="group='+id+'"]')
 await p.waitForFunction(n=>document.querySelectorAll('input[name=type]:checked').length===n,n)
}
await go('/products?brand=ebara')
await click('[value=submersible]')
await p.fill('.searchBox input','pump')
await wait('.productGrid a[href*="from="]')
await p.evaluate(()=>scrollTo(0,245))
const y=await p.evaluate(()=>scrollY)
await click('.productGrid a')
await click('.pager a')
await wait('.productGrid a')
await p.waitForTimeout(450)
assert.equal(await p.inputValue('.searchBox input'),'pump')
assert.equal(await p.locator('input:checked').count(),2)
assert(Math.abs(await p.evaluate(()=>scrollY)-y)<30)
await p.goBack()
await wait('.pager')
await p.goForward()
await wait('.productGrid a')
assert.equal(await p.inputValue('.searchBox input'),'pump')
console.log("return passed")
await p.setViewportSize({width:390,height:844})
await go('/products')
await click('.filterToggle')
for(const v of ['ebara','leo','submersible','centrifugal'])await click('input[value="'+v+'"]')
assert.equal(await p.locator('.productGrid a').count(),4)
await p.keyboard.press('Escape')
await wait('.filterToggle[aria-expanded=false]')
await p.fill('.searchBox input','xxxxx')
await click('.empty button')
await wait('.productGrid a')
await click('button[aria-controls=channels]')
await wait('#channels a')
await p.keyboard.press('Escape')
await wait('button[aria-controls=channels][aria-expanded=false]')
console.log("mobile passed")
await go('/catalog')
await p.emulateMedia({media:'print'})
assert.equal(await p.locator('.sheet>a:visible').count(),6)
await p.pdf()
await p.emulateMedia({media:'screen'})
for(const path of ['/','/products','/services','/contact','/article']){
 await go(path)
 for(const lang of ['en','th']){
  await click('button[lang='+lang+']')
  await wait('html[lang='+lang+']')
 }
}
for(const width of [320,390]){
 await p.setViewportSize({width,height:744})
 for(const [url,selector] of [['/products','.searchBox'],['/services','#serviceInfo .btn'],['/contact','form button']]){
  await go(url)
  await wait(selector)
  await p.locator(selector).first().evaluate(e=>e.scrollIntoView({block:'end'}))
  await p.waitForTimeout(200)
  assert(await p.evaluate(sel=>{
    const a=document.querySelector(sel).getBoundingClientRect(),b=document.querySelector('[aria-controls=channels]').getBoundingClientRect()
    return a.right<=b.left || a.bottom<=b.top || a.top>=b.bottom
  },selector),selector+' '+width)
 }
}
console.log('language, quick contact and print passed')
await b.close();process.exit(0)
}catch(e){console.error(e);process.exit(1)}
}))
