const {chromium}=require("playwright"),assert=require("node:assert/strict")
const app=require("next")({dev:false,dir:process.env.TEST_DIR||"."})
app.prepare().then(()=>require("http").createServer(app.getRequestHandler()).listen(0,"127.0.0.1",async function(){
try{
require('node:fs').mkdirSync('.dist',{recursive:true})
const root="http://127.0.0.1:"+this.address().port
const b=await chromium.launch({channel:"chrome"})
const p=await b.newPage({baseURL:root,viewport:{width:1440,height:800}})
p.setDefaultTimeout(5000)
await p.route("**/*",r=>r.request().url().startsWith("http")&&!r.request().url().startsWith(root)?r.abort():r.continue())
for(const test of ['flow','languages']){
 const result=await require('./'+test)(p,root)
 console.log(test,JSON.stringify(result))
 assert.deepEqual(result.errors,[])
}
await b.close();process.exit(0)
}catch(e){console.error(e);process.exit(1)}
}))
