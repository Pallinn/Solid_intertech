const fs = require('node:fs')
const path = require('node:path')
const {execFileSync}=require('node:child_process')
fs.mkdirSync('.dist',{recursive:true})
const env={...process.env,SOLID_SITE_URL:'https://example.invalid',SOLID_ENABLE_INDEXING:'true'}
const dir=fs.mkdtempSync(path.resolve('.dist/fixtures-'))
try {
 for(const name of ['src','public','package.json','next.config.ts','postcss.config.js','tsconfig.json','eslint.config.mjs']){
  fs.cpSync(name,path.join(dir,name),{recursive:true})
 }
 const catalog=path.join(dir,'src/constants/catalog.ts')
 fs.appendFileSync(catalog,"\ncatalog.push(...data.map(p=>({...p,type:p.id,brand:'TEST_ONLY'})))\n")
 const crash=path.join(dir,'src/app/(site)/test-error')
 fs.mkdirSync(crash)
 fs.writeFileSync(path.join(crash,'page.tsx'),"'use client'; import {useEffect} from 'react';export default function Test(){useEffect(()=>{throw Error('FIXTURE_PRIVATE')},[]);return null}")
 execFileSync(process.execPath,[require.resolve('next/dist/bin/next'),'build'],{cwd:dir,env,stdio:'inherit'})
 execFileSync(process.execPath,['tests/check-fixture.cjs'],{env:{...env,TEST_DIR:dir},stdio:'inherit'})
} finally {
 fs.rmSync(dir,{recursive:true,force:true})
}
