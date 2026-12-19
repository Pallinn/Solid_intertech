'use client'
import {createContext,useContext,useTransition} from 'react'
import {useRouter} from 'next/navigation'
import {translator,type Language} from '@/lib/language'
const Context=createContext<Language>('th')
export function LanguageProvider({lang,children}:{lang:Language,children:React.ReactNode}){
 return <Context.Provider value={lang}>{children}</Context.Provider>
}
export function useTranslator(){return translator(useContext(Context))}
export function LanguageSwitch(){
 const current=useContext(Context)
 const router=useRouter()
 const [pending,start]=useTransition()
 return <div className="languages" aria-label="Language">
  {(['th','en'] as const).map(lang=><button type="button" key={lang} lang={lang} aria-label={lang==='th'?'ภาษาไทย':'English'} aria-pressed={current===lang} disabled={pending} onClick={()=>{
   if(current===lang)return
   document.cookie='solid-lang='+lang+'; Path=/; Max-Age=31536000; SameSite=Lax'
   start(()=>router.refresh())
  }}>{lang.toUpperCase()}</button>)}
 </div>
}
