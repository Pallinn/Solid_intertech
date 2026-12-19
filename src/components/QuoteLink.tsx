import Link from 'next/link'
import type {ReactNode} from 'react'
import type {ProductCategory,Service} from '@/constants/content'

type Props = {
  topic: ProductCategory['slug'] | Service['slug']
  brand?: string
  children: ReactNode
}

export default function QuoteLink({topic,brand,children}:Props) {
  const params=new URLSearchParams({topic})
  if(brand) params.set('brand',brand.toLowerCase())
  return <Link className="btn" href={'/contact?'+params+'#form'}>{children}</Link>
}
