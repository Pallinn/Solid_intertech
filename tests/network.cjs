const app=require('next')({dev:false,dir:process.env.TEST_DIR||'.'})

app.prepare().then(()=>require('http').createServer(app.getRequestHandler()).listen(3485,'127.0.0.1',async()=>{
try{
const b=await require('playwright').chromium.launch({channel:'chrome'}),p=await b.newPage()
const root='http://127.0.0.1:3485'
await p.route('**/*',r=>r.request().url().startsWith('http')&&!r.request().url().startsWith(root)?r.abort():r.continue())
p.setDefaultTimeout(5500)
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.setViewportSize({width:1440,height:900})
for(const path of ['','products','about','services']){
await p.goto(root+'/'+path)
await p.waitForTimeout(900)
console.log(path,await p.evaluate(()=>{const entries=performance.getEntriesByType('resource').filter(x=>x.name.startsWith(location.origin));return [entries.length, entries.filter(e=>/\.(png|jpg|svg|webp)|_next\/image/.test(e.name)).reduce((a,b)=>a+b.encodedBodySize,0)]}))
}
await b.close();process.exit(errors.length?1:0)
}catch(e){console.error(e);process.exit(1)}
}))


