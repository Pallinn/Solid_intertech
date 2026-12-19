const app=require('next')({dev:false,dir:process.env.TEST_DIR||'.'})
app.prepare().then(()=>require('http').createServer(app.getRequestHandler()).listen(3482,'127.0.0.1',async()=>{
try{
const b=await require('playwright').chromium.launch({channel:'chrome'}),p=await (await b.newContext()).newPage()
const root='http://127.0.0.1:3482'
await p.route('**/*',r=>r.request().url().startsWith('http')&&!r.request().url().startsWith(root)?r.abort():r.continue())
p.setDefaultTimeout(5500)
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
const go=async route=>p.goto(root+'/'+route)
const {AxeBuilder}=require('@axe-core/playwright')
for(const path of ['','products','services','about','contact','catalog','article','blog','product-profile','product-1']){
await go(path)
await p.waitForTimeout(240)
const result=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa']).analyze()
if(result.violations.length)errors.push(path)
console.log(path,JSON.stringify(result.violations.map(v=>[v.id,v.nodes.length,v.nodes.slice(0,15).map(n=>n.target)])))
}
await b.close();process.exit(errors.length?1:0)
}catch(e){console.error(e);process.exit(1)}
}))

