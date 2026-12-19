'use client'
import {company,offices,tel} from '@/constants/company'
import {useTranslator} from '@/components/Language'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {MessageCircle,Phone,Facebook,Mail,X} from 'lucide-react'
import {useState,useEffect,useRef} from 'react'
import styles from './QuickContact.module.css'

export default function QuickContact(){
 const t=useTranslator()
 
 const path=usePathname()
 const [open,setOpen]=useState(false)
 const phones=useRef<HTMLDialogElement>(null)
 const panel=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const widget=panel.current
  if(!widget)return
  const viewport=matchMedia('(max-width:767px)')
  const controls=document.querySelectorAll('main .searchBox, main .filterToggle, main .btn, main form input, main form textarea, main form select, main form button, main .productPages button')
  function position(){
   if(!widget)return
   let lift=0
   if(viewport.matches){
    const rect=widget.getBoundingClientRect()
    const bottom=rect.bottom+(Number(widget.dataset.lift)||0)
    const boxes=Array.from(controls,el=>el.getBoundingClientRect())
      .filter(box=>box.right>rect.left-6 && box.left<rect.right)
      .sort((a,b)=>b.top-a.top)
    for(const box of boxes){
     if(box.bottom>bottom-lift-rect.height-6 && box.top<bottom-lift+6)
      lift=bottom-box.top+8
    }
    if(lift>bottom-rect.height-70) lift=0
   }
   widget.dataset.lift=String(lift)
   widget.style.transform='translateY(-'+lift+'px)'
  }
  position()
  window.addEventListener('scroll',position,{passive:true})
  window.addEventListener('resize',position)
  return ()=>{window.removeEventListener('scroll',position);window.removeEventListener('resize',position)}
 },[path])
 useEffect(()=>{
  if(!open)return
  function close(e:PointerEvent){if(!panel.current?.contains(e.target as Node))setOpen(false)}
  function escape(e:KeyboardEvent){if(e.key==='Escape'){setOpen(false);panel.current?.querySelector('button')?.focus()}}
  document.addEventListener('pointerdown',close)
  document.addEventListener('keydown',escape)
  return ()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',escape)}
 },[open])
 const base='flex items-center justify-center rounded-full text-white shadow-lg transition hover:scale-105 no-underline'
 const circle=base+' size-[min(52px,15dvh)] md:size-[min(64px,15dvh)]'
 return <div ref={panel} className={styles.widget+" fixed right-4 z-50 flex flex-col-reverse items-end gap-3 md:right-6"}>
  <button className={styles.toggle+' cursor-pointer border-0 text-white text-base font-bold rounded-full shadow-lg'}
   onClick={()=>setOpen(!open)} aria-label={open?t("ปิดช่องทางติดต่อ"):t("ช่องทางติดต่อ")} aria-controls="channels" aria-expanded={open}>
   <span className={styles.label}><MessageCircle size={26}/>{t("ติดต่อเรา")}</span>
   <X className={styles.close} size={32}/>
  </button>
  <div id="channels" className={styles.channels} inert={!open} onClick={()=>setOpen(false)}>
   <div className="grid gap-3">
    <Link className={circle+' bg-[#06c755] font-bold text-sm'} href={company.line} target="_blank" rel="noreferrer">LINE</Link>
    <Link className={circle+' bg-sky-500'} href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook fill="white"/></Link>
    <button type="button" className={circle+" bg-amber-500 border-0 cursor-pointer"} aria-haspopup="dialog" aria-label={t("โทรศัพท์","Phone")} onClick={()=>phones.current?.showModal()}><Phone fill="white"/></button>
    <Link className={circle+' bg-[#005da2]'} href="/contact#form" aria-label={t("กรอกฟอร์มติดต่อเรา","Contact form")}><Mail/></Link>
   </div>
  </div>
  <dialog ref={phones} className={styles.phones} aria-labelledby="phoneTitle"
    onClose={()=>panel.current?.querySelector('button')?.focus({preventScroll:true})}
    onClick={e=>{if(e.target===e.currentTarget)phones.current?.close()}}>
    <div>
      <div className={styles.heading}>
        <h2 id="phoneTitle">{t("เลือกเบอร์โทรศัพท์","Choose a phone number")}</h2>
        <button type="button" aria-label={t("ปิด","Close")} onClick={()=>phones.current?.close()}><X size={22}/></button>
      </div>
      {offices.map(office=><section key={office.id}>
        <h3>{t(office.name,office.en)}</h3>
        {office.phones.map(number=><a key={number} href={tel(number)}>
          <Phone size={18} aria-hidden />{number}
        </a>)}
      </section>)}
    </div>
  </dialog>
 </div>
}

