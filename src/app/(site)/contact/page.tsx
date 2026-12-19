import {pageMeta} from '@/lib/seo'
export function generateMetadata(){return pageMeta('/contact')}
import {company,offices,maps,tel,mail} from '@/constants/company'
import {catalog} from '@/constants/catalog'
import { getTranslator } from "@/lib/serverLanguage";
import Inner from "@/components/Inner";
import ContactForm from "@/components/ContactForm";
import { bySlug } from "@/constants/content";
import {
  MapPin,
  Navigation,
  Phone,
  Printer,
  Mail,
  ExternalLink,
} from "lucide-react";
import "./contact.css";

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string; quote?: string;brand?:string }>;
}) {
  const t = await getTranslator();
  const { topic = "", quote,brand } = await searchParams;
  const selectedBrand=catalog.find(x=>x.slug===topic&&x.brand!=='unknown'&&x.brand.toLowerCase()===brand)?.brand
  const subject = bySlug(topic)?.th;
  return (
    <Inner section="CONTACT">
      <div className="officePage">
        {offices.map((o, i) => {
          const map = maps(o.address);
          return (
            <section className="officeRow" key={o.id} id={o.id}>
              <div>
                <small>SOLID INTERTECH CO., LTD.</small>
                <h2>{t(o.name, o.en)}</h2>
                <address>
                  <div>
                    <MapPin />
                    <span>{t(o.address, o.english)}</span>
                  </div>
                  <div id={i ? "phuket-phone" : "phone"}>
                    <Phone />
                    <span>
                      {t("โทร", "Tel")}{" "}
                      {o.phones.map((phone, j) => (
                        <span key={phone}>
                          {j > 0 ? " · " : ""}
                          <a
                            href={
                              tel(phone,true)
                            }
                          >
                            {phone}
                          </a>
                        </span>
                      ))}
                    </span>
                  </div>
                  <div>
                    <Printer />
                    <span>
                      {t("แฟกซ์", "Fax")} {o.fax}
                    </span>
                  </div>
                  <div id={i ? "phuket-email" : "email"}>
                    <Mail />
                    <a href={mail(o.email)}>{o.email}</a>
                  </div>
                </address>
                <div className="officeLinks">
                  <a
                    className="btn"
                    href={
                      map.directions
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation />
                    {t("ขอเส้นทาง", "Directions")}
                  </a>
                  <a
                    href={
                      map.view
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("เปิดใน Google Maps", "Open in Google Maps")}{" "}
                    <ExternalLink />
                  </a>
                </div>
              </div>
              <iframe
                loading="lazy"
                title={t("แผนที่ ", "Map of ") + t(o.name, o.en)}
                src={
                  map.embed +
                  "&hl=" +
                  t("th", "en")
                }
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </section>
          );
        })}
        <section className="officeRow officeInquiry">
          <div>
            <small>GET IN TOUCH</small>
            <h2>{t("ติดต่อ SOLID Intertech", "Contact SOLID Intertech")}</h2>
            <p>
              {t(
                "สอบถามสินค้า บริการ หรือขอใบเสนอราคาจากสำนักงานใหญ่",
                "Contact our head office about products, services or a quotation.",
              )}
            </p>
            <a
              id="line"
              href={company.line}
              target="_blank"
              rel="noopener noreferrer"
            >
              LINE {company.lineName} ↗
            </a>
            <br />
            <a
              id="facebook"
              href={company.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook · Solid Intertech ↗
            </a>
          </div>
          <ContactForm key={topic + quote + selectedBrand} subject={subject&&selectedBrand?selectedBrand+' '+t(subject):subject} quote={!!quote} />
        </section>
      </div>
    </Inner>
  );
}
