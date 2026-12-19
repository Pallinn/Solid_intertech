import {pageMeta} from '@/lib/seo'
export function generateMetadata(){return pageMeta('/products')}
import Link from 'next/link'
import {Suspense} from 'react'
import ProductBrowser from '@/components/ProductBrowser'
import {getTranslator} from '@/lib/serverLanguage'
export default async function Products(){
 const t=await getTranslator()
 return <main className="range">
      <section className="rangeHero compact">
        <div className="wrap">
          <div>
            <Link href="/">{t("หน้าแรก")}</Link>　/　
            {t("สินค้าทั้งหมด")}
          </div>
          <h1>{t("สินค้าทั้งหมด")}</h1>
        </div>
      </section>
<Suspense fallback={<div className="wrap browse pendingProducts" role="status">
 <span>{t("กำลังโหลดสินค้า","Loading products")}</span><div className="productGrid">{[1,2,3].map(n=><div key={n}/>)}</div>
 </div>}><ProductBrowser/></Suspense></main>
}
