import {pageMeta} from '@/lib/seo'
export function generateMetadata(){return pageMeta('/services')}
import ServiceTabs from '@/components/ServiceTabs'
import { Suspense } from 'react'
import './services.css'
export default function Services(){return <Suspense fallback={<div role="status">…</div>}><ServiceTabs/></Suspense>}
