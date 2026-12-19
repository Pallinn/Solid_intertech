export const offices = [
  {
    id: "head-office",
    name: "สำนักงานใหญ่ สมุทรปราการ",
    en: "Head office · Samut Prakan",
    address:
      "9/17 หมู่ 1 ถนนศรีนครินทร์ ต.บางแก้ว อ.บางพลี จ.สมุทรปราการ 10540",
    english:
      "9/17 Moo 1, Srinakarin Road, Bang Kaeo, Bang Phli, Samut Prakan 10540",
    phones: ["081-559-8242", "02-738-7747", "02-738-7748"],
    fax: "02-753-7161",
    email: "solidintertech@gmail.com",
  },
  {
    id: "phuket",
    name: "สาขาภูเก็ต",
    en: "Phuket branch",
    address:
      "59/24 หมู่ 6 ถนนทุ่งคา-ควนดินแดง ต.รัษฎา อ.เมืองภูเก็ต จ.ภูเก็ต 83000",
    english:
      "59/24 Moo 6, Tungka-Kuandindang Road, Ratsada, Mueang Phuket, Phuket 83000",
    phones: ["076-528-644", "076-528-645"],
    fax: "076-528-645",
    email: "solid.phuket@gmail.com",
  },
] as const;

export type Office = typeof offices[number]
export const company = {
 name:'SOLID INTERTECH',
 facebook:'https://www.facebook.com/solidintertech',
 line:'https://lin.ee/7PWphIk',
 lineName:'@solidintertech',
 // Retain the original, distinct hero contacts pending owner confirmation.
 heroLine:'https://line.me/R/ti/p/@654duxvb',
 heroAccount:'@654duxvb',
 heroPhone:'0273877478',
 footerMaps:['9/17 Moo 1, Srinakarin Rd., Bang Kaeo, Bang Phli, Samut Prakan 10540, Thailand', '59/24 Moo 6, Tungka-Kuandindang Rd., Ratsada, Mueang Phuket, Phuket 83000, Thailand'],
 mainRange:'02-738-7747-8',
 footerPhones:['081-5598242','0-2738-7747-8','(076) 528-644 - 5'],
 footerFax:'(076)528-645'
} as const
export const tel=(phone:string,international=false)=>{
 const digits=phone.replace(/\D/g,'')
 return 'tel:'+(international?'+66'+digits.slice(1):digits)
}
export const mail=(email:string)=>'mailto:'+email
export function maps(address:string){
 const dest=encodeURIComponent(address)
 return {
  view:'https://www.google.com/maps/search/?api=1&query='+dest,
  directions:'https://www.google.com/maps/dir/?api=1&destination='+dest,
  embed:'https://maps.google.com/maps?output=embed&z=16&q='+dest
 }
}
