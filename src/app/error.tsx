'use client'
import Link from 'next/link'
import {useTranslator} from '@/components/Language'
export default function ErrorPage({reset}:{reset:()=>void}){
 const t=useTranslator()
 return <main role="alert" className="site recovery"><strong>SOLID INTERTECH</strong>
 <h1>{t('โหลดหน้านี้ไม่ได้','Unable to load this page')}</h1>
 <button className="btn" onClick={reset}>{t('ลองอีกครั้ง','Try again')}</button>
 <Link className="btn" href="/">{t('หน้าแรก')}</Link></main>
}
