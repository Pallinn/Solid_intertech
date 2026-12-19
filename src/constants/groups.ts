import type {ProductId} from './content'
import {Droplets,Wind,SlidersHorizontal} from 'lucide-react'
export const groups=[
 {id:'pumps',th:'ระบบสูบน้ำ',en:'Pumping',icon:Droplets,items:["submersible","centrifugal"] as ProductId[],image:23,description:['สูบส่งน้ำเสียจากบ่อพักและหมุนเวียนน้ำในระบบ','Transfer wastewater from sumps and circulate treated water.']},
 {id:'aeration',th:'เติมอากาศและบำบัดชีวภาพ',en:'Aeration & biological treatment',icon:Wind,items:["blower","diffuser","media"] as ProductId[],image:22,description:['จ่ายอากาศและเพิ่มพื้นที่ให้จุลินทรีย์เติบโตในบ่อบำบัด','Distribute air and support microbial growth in treatment tanks.']},
 {id:'control',th:'ระบบควบคุมระดับน้ำ',en:'Level control',icon:SlidersHorizontal,items:["float"] as ProductId[],image:21,description:['ควบคุมการทำงานของปั๊มตามระดับน้ำในบ่อ','Control pump operation as the water level rises and falls.']}
]
