import type { Metadata } from 'next'
import {getTranslator} from './serverLanguage'

export function siteURL(){
 if(process.env.SOLID_ENABLE_INDEXING!=='true') return null
 try{
  const url=new URL(process.env.SOLID_SITE_URL||'')
  if(url.protocol==='https:' && !url.username && !url.password) return url.origin
 }catch { /* Demo without a configured domain */ }
 return null
}
export const pages={
 '/':['ระบบบำบัดน้ำเสียและปั๊มน้ำ','Wastewater systems and pumps','ออกแบบ ติดตั้ง และดูแลระบบบำบัดน้ำเสียและระบบประปา','Design, installation and maintenance of wastewater and water supply systems.'],
 '/about':['เกี่ยวกับเรา','About us','ประวัติและพันธมิตรของโซลิด อินเตอร์เทค','Company history and partners.'],
 '/products':['สินค้าทั้งหมด','All products','ค้นหาปั๊มและอุปกรณ์บำบัดน้ำเสียตามยี่ห้อและประเภท','Browse wastewater equipment by brand and type.'],
 '/services':['บริการของเรา','Our services','ออกแบบ ติดตั้ง ซ่อมปั๊ม และดูแลระบบบำบัดน้ำเสีย','Consulting, installation, pump repairs and maintenance.'],
 '/catalog':['แคตตาล็อกสินค้า','Product catalogue','ข้อมูลสินค้าสำหรับพิมพ์และขอใบเสนอราคา','Printable product information and quotation details.'],
 '/product-profile':['สินค้าและบริการ','Products and services','หมวดหมู่สินค้าและบริการระบบน้ำเสีย','Wastewater equipment and service categories.'],
 '/contact':['ติดต่อเรา','Contact us','ข้อมูลติดต่อสำนักงานสมุทรปราการและภูเก็ต','Contact our Samut Prakan and Phuket offices.'],
 '/blog':['บทความ','Articles','บทความเกี่ยวกับปั๊มและระบบบำบัดน้ำเสีย','Articles on pumps and wastewater treatment.'],
 '/article':['6 อุปกรณ์ในระบบบำบัดน้ำเสีย','Six wastewater treatment components','หน้าที่ของปั๊ม เครื่องเติมอากาศ และอุปกรณ์ควบคุมระดับน้ำ','How pumps, aerators and water level controls work.'],
} as const
export function metadataFor(path:string,title:string,description:string):Metadata{
 const base=siteURL()
 const url=base?base+path:undefined
 return {title,description,alternates:url?{canonical:url}:undefined,
 openGraph:{title:title+' | SOLID Intertech',description,type:'website',url,siteName:'SOLID Intertech'}}
}
export async function pageMeta(path:keyof typeof pages){
 const t=await getTranslator(),[th,en,desc,english]=pages[path]
 return metadataFor(path,t(th,en),t(desc,english))
}
