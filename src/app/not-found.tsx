import Link from 'next/link'
import {getTranslator} from '@/lib/serverLanguage'
export const metadata={title:'404',robots:{index:false}}
export default async function Missing(){
 const t=await getTranslator()
 return <main className="site recovery"><strong>SOLID INTERTECH</strong>
 <h1>404 · {t('ไม่พบหน้าที่ต้องการ','Page not found')}</h1>
 <Link className="btn" href="/">{t('หน้าแรก')}</Link>
 <Link className="btn" href="/products">{t('สินค้าทั้งหมด')}</Link></main>
}
