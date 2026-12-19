import Link from 'next/link'
import {getTranslator} from '@/lib/serverLanguage'
export default async function Inner({section,title,children,back}:{section:string,back?:string,title?:string,children:React.ReactNode}){
 const t=await getTranslator()
 const names:Record<string,string>={ABOUT:'เกี่ยวกับเรา',BLOG:'บทความ',CONTACT:'ติดต่อเรา',PRODUCTS:'สินค้าทั้งหมด','PRODUCT / PROFILE':'สินค้าและบริการ'}
 const label=section==='SERVICES'?t('บริการของเรา','Our services'):t(names[section]||section)
 return <main><div className="banner"><div className="wrap">
  <h1>{title||label}</h1><Link href="/">{t('หน้าแรก')}</Link>　›　{title?<><Link href={section==='BLOG'?'/blog':section==='PRODUCTS'?(back||'/products'):section==='SERVICES'?'/services':'/product-profile'}>{label}</Link>　›　{title}</>:label}
 </div></div><div className="wrap inner">{children}</div></main>
}

