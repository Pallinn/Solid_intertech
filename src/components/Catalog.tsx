import {getTranslator} from '@/lib/serverLanguage'
import Link from 'next/link'
import {data,services} from '@/constants/content'
export async function Catalog(){
 const t=await getTranslator()
 
 return <div id="catalog">{data.map(({img,th:title,en,slug})=>
  <article key={en}><Link href={"/"+slug}>
   <img src={'/'+img+'.jpg'} alt={t(title)}/><h3>{en}</h3><span className="btn">{t("ดูสินค้าเพิ่มเติม")}</span>
  </Link></article>)}</div>
}
export async function Services(){
 const t=await getTranslator()
 
 return <section className="wrap services"><strong>ONE<br/>STOP<br/>SERVICE</strong>
  {services.map(({id,en,th,scope,photo,icon})=><Link key={en} href={"/services?service="+id}>
   <img src={icon} alt=""/><b>{en}</b>{t(th)}
  </Link>)}
 </section>
}
