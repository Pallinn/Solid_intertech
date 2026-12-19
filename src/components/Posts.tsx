import {getTranslator} from '@/lib/serverLanguage'
import Link from 'next/link'
import {posts} from '@/constants/content'
export default async function Posts({related=false}:{related?:boolean}){
 const t=await getTranslator()
 
 return <>{posts.slice(related?1:0).map(([id,title,description,img])=>
  <Link href={'/'+id} key={id} className="transition-transform hover:-translate-y-1">
   <img src={'/'+img+(img===9?'.png':'.jpg')} alt=""/>
   <h3>{t(title)}</h3><p>{t(description)}</p><b>{t('อ่านต่อ','Read more')} →</b>
  </Link>)}</>
}
