"use client";

import QuoteLink from './QuoteLink'
import { useSearchParams } from "next/navigation";
import { ArrowRight, DraftingCompass, HardHat, Wrench, ClipboardCheck } from "lucide-react";
import { services, serviceById } from "@/constants/content";
import { useTranslator } from "@/components/Language";


const icons = { design: DraftingCompass, installation: HardHat, supply: Wrench, maintenance: ClipboardCheck };
export default function ServiceTabs(){
  const t=useTranslator();
  const current=serviceById(useSearchParams().get("service"));
  const {th,en,scope,info:prep,photo,slug}=current;
  return (
    <main className="servicePage">
      <div className="wrap">
        <h1>{t("บริการของเรา", "Our services")}</h1>
        <div className="serviceChoices" role="group" aria-label={t("เลือกบริการ","Choose a service")}
          onKeyDown={event=>{
            const buttons=Array.from(event.currentTarget.querySelectorAll('button'))
            const index=buttons.indexOf(event.target as HTMLButtonElement)
            const next=event.key==="ArrowRight" ? index+1 : event.key==="ArrowLeft" ? index-1 : null
            if(next!==null){event.preventDefault();buttons[(next+buttons.length)%buttons.length].focus()}
          }}>
          {services.map(({id,label,english}) => { const Icon=icons[id]; return (
            <button key={id} aria-pressed={current.id === id} aria-controls="serviceInfo" onClick={() => current.id !== id && window.history.pushState(null,"","?service="+id)}>
              <Icon size={26} aria-hidden />{t(label,english)}
            </button>
          )})}
        </div>
        <section id="serviceInfo" aria-live="polite">
          <img src={"/" + photo} alt="" />
          <div>
            <h2>{t(th, en)}</h2>
            <p>{t(scope)}</p>
            <h3>{t("ข้อมูลที่ควรเตรียม", "What to prepare")}</h3>
            <p>{t(prep)}</p>
            <QuoteLink topic={slug}>
              {t("ขอใบเสนอราคา")} <ArrowRight size={18} />
            </QuoteLink>
          </div>
        </section>
      </div>
    </main>
  );
}
