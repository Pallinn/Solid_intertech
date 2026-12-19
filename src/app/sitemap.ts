import {siteURL,pages} from '@/lib/seo'
import {details,stories} from '@/lib/routes'
export const dynamic='force-dynamic'
export default function sitemap(){
 const base=siteURL()
 return base?[...Object.keys(pages),...details.map(d=>'/'+d.slug),...stories.map(s=>'/'+s[0])].map(path=>({url:base+path})):[]
}
