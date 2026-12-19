import QuoteLink from '@/components/QuoteLink'
import {metadataFor} from '@/lib/seo'
import {listQuery} from '@/lib/productQuery'
import {catalog} from '@/constants/catalog'
import {getTranslator} from '@/lib/serverLanguage'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowLeft,ArrowRight} from 'lucide-react'
import {details,stories} from '@/lib/routes'
import Inner from '@/components/Inner'
import Why from '@/components/why-treatment'
import Pump from '@/components/pump-guide'
import Air from '@/components/air-guide'

type Props={searchParams:Promise<{brand?:string;from?:string}>,params:Promise<{slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){
 return [...details.map(({slug})=>({slug})),...stories.map(([slug])=>({slug}))]
}
export async function generateMetadata({params}:Props){
 const {slug}=await params
 const translate=await getTranslator()
 const item=details.find(d=>d.slug===slug)
 const post=stories.find(s=>s[0]===slug)
 if(item)return metadataFor('/'+slug,translate(item.title,item.name),translate(item.text))
 if(post)return metadataFor('/'+slug,translate(post[1]),translate(post[2]))
 return {robots:{index:false}}
}
export default async function DetailPage({params,searchParams}:Props){
 const t=await getTranslator()
 
 const {slug}=await params
 const {brand,from}=await searchParams
 const query=listQuery(from)
 const back='/products'+(query?'?'+query:'')
 const selectedBrand=catalog.find(x=>x.slug===slug&&x.brand!=='unknown'&&x.brand.toLowerCase()===brand)?.brand
 const item=details.find(d=>d.slug===slug)
 if(item)return <Inner section="PRODUCTS" back={back} title={item.name}>
  <section className="split">
   <img className="feature" src={item.image} alt={item.name}/>
   <div><small>{selectedBrand?selectedBrand+' · '+t('ข้อมูลตัวอย่าง','Preview'):'SOLID INTERTECH'}</small><h2>{t(item.title)}</h2><p>{t(item.text)}</p>
    <h3>{t("ข้อมูลที่ใช้สอบถาม")}</h3><p>{t(item.info)}</p>
    <QuoteLink topic={item.slug} brand={selectedBrand}>{t("ขอใบเสนอราคา")}</QuoteLink>
   </div>
  </section>
  <Pager back={back} next={item.next+(query?'?from='+encodeURIComponent(query):'')}/>
 </Inner>
 const index=stories.findIndex(s=>s[0]===slug)
 const Story=[Why,Pump,Air][index]
 if(!Story)notFound()
 const [,title,,img]=stories[index]
 return <Inner section="BLOG" title={t(title)}>
  <article className="story">
   <img src={'/'+img+'.jpg'} alt={t(title)}/><Story/>
   <Link className="btn" href="/contact#form">{t("สอบถามทีมงาน")}</Link>
  </article>
  <Pager back="/blog" next={'/'+(stories[index+1]?.[0]||'article')}/>
 </Inner>
}
async function Pager({back,next}:{back:string,next:string}){
 const t=await getTranslator()
 
 return <div className="pager">
  <Link className="inline-flex items-center gap-2" href={back}><ArrowLeft size={18}/>{back==='/blog'?t("บทความทั้งหมด"):t("สินค้าทั้งหมด")}</Link>
  <Link className="inline-flex items-center gap-2" href={next}>{t("ดูรายการถัดไป")}<ArrowRight size={18}/></Link>
 </div>
}

