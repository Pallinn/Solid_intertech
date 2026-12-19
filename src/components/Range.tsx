import Link from 'next/link'
import {ArrowRight,ArrowUpRight} from 'lucide-react'
import {getTranslator} from '@/lib/serverLanguage'
import {services} from '@/constants/content'
import {groups} from '@/constants/groups'

export default async function Range(){
 const t=await getTranslator()
 return <main className="range">
  <section className="rangeHero"><div className="wrap">
   <div><Link href="/">{t('หน้าแรก')}</Link>　/　{t('สินค้าและบริการ')}</div>
   <h1>{t('สินค้าและบริการ')}</h1>
   <p>{t('อุปกรณ์และงานวิศวกรรมสำหรับระบบบำบัดน้ำเสีย','Equipment and engineering for wastewater treatment')}</p>
   <Link href="/products">{t('สินค้าทั้งหมด')} <ArrowRight size={18}/></Link>
   <a href="#services">{t('บริการของเรา','Our services')} ↓</a>
  </div></section>
  <div className="wrap">
   <section className="collection">
    <small>SOLID INTERTECH</small><h2>{t('เลือกอุปกรณ์ตามการใช้งาน','Explore by application')}</h2>
    <div className="groupCards">{groups.map(({id,image,icon:Icon,th,en,description})=>
     <Link key={id} href={'/products?group='+id}>
      <img src={'/'+image+'.jpg'} alt=""/>
      <div><Icon size={32}/><h3>{t(th,en)}</h3><p>{t(description[0],description[1])}</p>
      <b>{t('ดูสินค้าเพิ่มเติม')} <ArrowRight size={18}/></b></div>
     </Link>)}</div>
   </section>
   <section id="services" className="collection">
    <small>ONE STOP SERVICE</small><h2>{t('บริการของเรา','Our services')}</h2>
    <div className="serviceList">{services.map(({id,en,th,scope,photo,icon})=>
     <Link href={"/services?service="+id} key={en}>
      <img src={icon} alt=""/><div><h3>{t(th)}</h3><p>{t(scope)}</p></div><ArrowUpRight/>
     </Link>)}</div>
   </section>
  </div>
 </main>
}
