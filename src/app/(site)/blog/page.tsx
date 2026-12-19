import {pageMeta} from '@/lib/seo'
export function generateMetadata(){return pageMeta('/blog')}
import Inner from '@/components/Inner'
import Posts from '@/components/Posts'
export default async function Blog(){
 
 return <Inner section="BLOG"><section className="posts"><Posts/></section></Inner>
}
