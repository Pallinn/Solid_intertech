'use client'
import {offices,company,maps} from '@/constants/company'
import {useTranslator} from '@/components/Language'
import Explore from './Explore'
import Link from 'next/link'
import {Facebook,Menu,X} from 'lucide-react'
import {usePathname} from 'next/navigation'
import {useState,useRef,useEffect} from 'react'
import {LanguageSwitch} from './Language'
const links=[['/',"หน้าแรก"],['/about',"เกี่ยวกับเรา"],['/products',"สินค้าทั้งหมด"],['/services',"บริการของเรา"],['/blog',"บทความ"],['/contact',"ติดต่อเรา"]]
export function Header(){
 const t=useTranslator()
 
 const path=usePathname()
 const active=path==='/catalog'||path.startsWith('/product-')?'/products':path.startsWith('/service-')?'/services':['/article','/why-treatment','/air-guide','/pump-guide'].includes(path)?'/blog':path
 const [open,setOpen]=useState(false)
 const ref=useRef<HTMLElement>(null)
 useEffect(()=>{
 function outside(e:PointerEvent){if(!ref.current?.contains(e.target as Node))setOpen(false)}
 function escape(e:KeyboardEvent){if(e.key==='Escape' && open){setOpen(false);ref.current?.querySelector<HTMLButtonElement>('[aria-controls=menu]')?.focus()}}
 document.addEventListener('pointerdown',outside)
 document.addEventListener('keydown',escape)
 return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)}
 },[open])
 return <header ref={ref} onClick={e=>{if((e.target as Element).closest("a"))setOpen(false)}}>
<div className="row wrap topNav"><Link className="companyMark" href="/"><img className="logo" width={72} height={72} alt="" src="/solid-13.webp"/><span>{company.name}</span></Link>
<button aria-label={t("เมนู")} aria-expanded={open} aria-controls="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
<nav id="menu" key={String(open)+path}>{links.map(([href,label])=>href==="/products"?<Explore key={href} label={t(label)} active={active===href}/>:<Link key={href} href={href} aria-current={active===href?"page":undefined}>{t(label,href==="/services"?"Our services":undefined)}</Link>)}</nav><LanguageSwitch/><Link className="quoteLink" href="/contact?quote=1#form">{t("ขอใบเสนอราคา")}</Link></div>
</header>
}
export function Footer(){
 const t=useTranslator()
 return <footer><div className="wrap">
<div><h2>SOLID INTERTECH CO.,LTD (Head Office)</h2>
<p><a className="officeMap" href={maps(company.footerMaps[0]).view} target="_blank" rel="noopener noreferrer"><span>{company.footerMaps[0]}<br/><u>{t("เปิดใน Google Maps","Open in Google Maps")} ↗</u></span></a></p><p><Link href="/contact#phone">{company.footerPhones[0]}</Link></p><p><Link href="/contact#phone">{company.footerPhones[1]}</Link></p><p><Link href="/contact#email">{offices[0].email}</Link></p></div>
<div><h2>SOLID INTERTECH CO.,LTD (PHUKET BRANCH)</h2>
<p><a className="officeMap" href={maps(company.footerMaps[1]).view} target="_blank" rel="noopener noreferrer"><span>{company.footerMaps[1]}<br/><u>{t("เปิดใน Google Maps","Open in Google Maps")} ↗</u></span></a></p><p><Link href="/contact#phone">TEL : {company.footerPhones[2]}</Link></p><p>FAX : {company.footerFax}</p><p><Link href="/contact#email">E-mail : {offices[1].email}</Link></p></div>
<div className="footerSocial">
  <a href={company.heroLine} target="_blank" rel="noopener noreferrer">
    <svg aria-hidden="true" viewBox="0 0 48 48" width="48" height="48">
      <path fill="white" d="M46 21c0-10-10-18-22-18S2 11 2 21c0 9 8 16 19 18 2 .3 1 3 1 5 0 1 1 1 2 .5C33 39 46 30 46 21Z"/>
      <text x="24" y="25" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="13" fill="#00a842">LINE</text>
    </svg>
    <span><strong>LINE OA</strong>{company.heroAccount}</span>
  </a>
  <a href={company.facebook} target="_blank" rel="noopener noreferrer">
    <Facebook aria-hidden="true" size={44} fill="#124ba4" strokeWidth={0} />
    <span><strong>Facebook</strong>Solid Intertech</span>
  </a>
</div>
</div></footer>
}

