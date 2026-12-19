import {siteURL} from '@/lib/seo'
export const dynamic='force-dynamic'
export default function robots(){
 const base=siteURL()
 return base?{rules:{userAgent:'*',allow:'/'},sitemap:base+'/sitemap.xml'}:{rules:{userAgent:'*',disallow:'/'}}
}
