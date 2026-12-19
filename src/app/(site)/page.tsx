import {pageMeta} from '@/lib/seo'
export function generateMetadata(){return pageMeta('/')}
import Home from '@/components/Home'
import {preload} from 'react-dom'
export default function Start(){
 preload('/solid-9.webp',{as:'image'})
 return <Home/>
}
