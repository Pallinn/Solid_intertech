import {siteURL} from '@/lib/seo'
import {language} from '@/lib/serverLanguage'
import {LanguageProvider} from '@/components/Language'
import './globals.css'
import './range.css'
import './shared.css'
import './navigation.css'
import './home.css'
import QuickContact from '@/components/QuickContact'
export const metadata = {robots:{index:!!siteURL(),follow:!!siteURL()},title: {default:'SOLID Intertech',template:'%s | SOLID Intertech'},icons:{icon:'/solid-13.webp'}}
export default async function RootLayout({children}:{children:React.ReactNode}){
  const lang=await language()
  return <html lang={lang}><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;600&family=Poppins:wght@400;600&family=Prompt:wght@400;600&family=Roboto:wght@500&display=swap"/></head><body className="m-0">
    <LanguageProvider lang={lang}>{children}
    <QuickContact/></LanguageProvider>
  </body></html>
}

