'use client'
import {useTranslator} from '@/components/Language'
import {useState} from 'react'
export function Share(){
 const t=useTranslator()
 
 const [done,setDone]=useState(false)
 async function copy(){const url=location.href.split('#')[0];try{await navigator.clipboard.writeText(url);setDone(true)}catch{prompt(t('คัดลอกลิงก์'),url)}}
 return <button id="share" onClick={copy}>{done?t("คัดลอกแล้ว ✓"):t("คัดลอกลิงก์บทความ ↗")}</button>
}
