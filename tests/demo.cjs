const app=require('next')({dev:false,dir:process.env.TEST_DIR||'.'}),fs=require('fs')
const mode=process.argv[2]||'after'
app.prepare().then(()=>require('http').createServer(app.getRequestHandler()).listen(3482,'127.0.0.1',async()=>{
try{
const b=await require('playwright').chromium.launch({channel:'chrome'}),p=await b.newPage()
const root='http://127.0.0.1:3482'
await p.route('**/*',r=>r.request().url().startsWith('http')&&!r.request().url().startsWith(root)?r.abort():r.continue())
p.setDefaultTimeout(5500)
const errors=[]
await p.addInitScript(()=>window.addEventListener('unhandledrejection',e=>console.log('rejected',e.reason?.target?.src||e.reason?.target?.href||String(e.reason))))
p.on('console',msg=>{if(msg.text().startsWith('rejected'))console.log(p.url(),msg.text())})
p.on('pageerror',e=>errors.push([p.url(),e.message,e.stack]))
const go=async route=>p.goto(root+'/'+route)
fs.mkdirSync('screenshots/'+mode,{recursive:true})
for(const width of [1440,768,390,320,360,760,767,1024,1100,1101]){
await p.setViewportSize({width,height:900})
for(const route of ['','products','services','contact',...([1440,390].includes(width)?['about','article','catalog','blog','product-profile','pump-guide','air-guide','why-treatment',...Array.from({length:6},(_,i)=>'product-'+(i+1)),...Array.from({length:4},(_,i)=>'service-'+(i+1))]:[])]){
const res=await go(route)
if(route==='products')await p.waitForSelector('.productGrid a')
if([1440,390].includes(width)){
 const broken=await p.evaluate(async()=>{const imgs=Array.from(document.images);await Promise.all(imgs.map(i=>{i.loading='eager';return i.decode().catch(()=>{})}));return imgs.filter(i=>!i.naturalWidth).map(i=>i.src)})
 if(broken.length)errors.push([route,broken])
 if(!await p.title()||!await p.locator('meta[name=description]').count()||!(await p.locator('meta[name=robots]').first().getAttribute('content')).includes('noindex'))errors.push([route,'seo'])
}
if(res.status()!==200)errors.push([width,route,res.status()])
if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))errors.push([width,route,'overflow'])
if([1440,768,390].includes(width)&&['','products','services','contact'].includes(route)){
console.log(width,route,await p.locator('.productGrid a').first().evaluateAll(es=>es[0]?.getBoundingClientRect().top))
await p.screenshot({path:'screenshots/'+mode+'/'+(route||'home')+width+'.png',fullPage:true})
}
}}
if((await go('missing-solid-path')).status()!==404)errors.push('404')
await p.waitForSelector('.recovery a')
await p.waitForTimeout(300)
await p.click('.recovery a[href="/products"]')
await p.waitForSelector('.productGrid a')
await go('missing-solid-page')
await p.click('.recovery a[href="/"]')
await p.waitForSelector('.solidHome')
for(const path of ['robots.txt','sitemap.xml']){
 const res=await p.request.get(root+'/'+path),body=await res.text()
 if(!res.ok()||(path==='robots.txt'?!body.includes('Disallow: /'):body.includes('<loc>')))errors.push([path,res.status()])
}
console.log(errors)
await b.close();process.exit(errors.length?1:0)
}catch(e){console.error(e);process.exit(1)}
}))

