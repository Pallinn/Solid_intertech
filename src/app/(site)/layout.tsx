import { Header, Footer } from '@/components/Shell'
export default function SiteLayout({children}:{children:React.ReactNode}){
 return <div className="site"><Header/>{children}<Footer/></div>
}
