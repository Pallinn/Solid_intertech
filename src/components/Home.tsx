import QuoteLink from './QuoteLink'
import {company,tel} from '@/constants/company'
import Brands from "./Brands";
import SlotNumber from "./SlotNumber";
import Link from "next/link";
import { getTranslator } from "@/lib/serverLanguage";
import { data, services, serviceById } from "@/constants/content";
import { ArrowRight, Facebook, Phone } from "lucide-react";
export default async function Home() {
  const t = await getTranslator();
  const steps = [
    [
      "รับฟังปัญหาและสำรวจพื้นที่",
      "Site assessment",
      "แจ้งลักษณะน้ำเสีย ปริมาณน้ำ และข้อจำกัดของพื้นที่",
      "Share the wastewater characteristics, flow and site constraints.",
    ],
    [
      "ออกแบบและเลือกอุปกรณ์",
      "Design and selection",
      "พิจารณาขนาดปั๊ม แนวท่อ และระบบเติมอากาศให้เหมาะกับหน้างาน",
      "Size pumps, piping and aeration for the site.",
    ],
    [
      "เสนอราคาและติดตั้ง",
      "Quotation and installation",
      "ตรวจรายการอุปกรณ์และตกลงแผนติดตั้งก่อนเริ่มงาน",
      "Review equipment and agree on an installation schedule.",
    ],
    [
      "ทดสอบและดูแลหลังติดตั้ง",
      "Commissioning and maintenance",
      "ตรวจการทำงานของระบบและวางแผนบำรุงรักษาตามรอบ",
      "Check operation and schedule regular service.",
    ],
  ];
  return (
    <main className="solidHome">
      <section className="hero">
        <div className="wrap">
          <div className="lead">
            <h1>
              {t("ระบบบำบัดน้ำเสีย", "Wastewater treatment")}
              <br />
              {t("และปั๊มน้ำอุตสาหกรรม", "& industrial pumps")}
            </h1>
            <p>
              {t("บริษัท โซลิด อินเตอร์เทค จำกัด", "Solid Intertech Co., Ltd.")}
              <br />
              {t(
                "ทีมงานมีประสบการณ์กว่า 27 ปี ด้านการออกแบบ ติดตั้ง และดูแลระบบบำบัดน้ำเสียสำหรับโรงงานและอาคาร",
                "Our team brings over 27 years of experience in wastewater system design, installation and maintenance.",
              )}
            </p>
            <div className="homeActions">
              <Link className="btn secondary" href="/about">
                {t("เกี่ยวกับเรา")}
              </Link>
              <Link className="btn" href="/products">
                {t("ดูสินค้าทั้งหมด", "View all products")}{" "}
                <ArrowRight size={17} />
              </Link>
            </div>
            <div className="heroContacts">
              <a href={company.heroLine} target="_blank" rel="noopener noreferrer" aria-label={t("แชตผ่าน LINE", "Chat on LINE")} title={"LINE "+company.heroAccount}>
                <svg aria-hidden="true" viewBox="0 0 36 36" width="34" height="34">
                  <path fill="white" d="M33 16C33 9.3 26.3 4 18 4S3 9.3 3 16c0 6 5.3 11 12.5 11.9 1.3.2 1.5.5 1.3 1.8l-.4 2c-.2 1 .5 1.2 1.6.7C24.4 29.5 33 22.7 33 16Z"/>
                  <text x="18" y="19.2" textAnchor="middle" fill="#06b950" fontFamily="Arial,sans-serif" fontSize="9" fontWeight="900">LINE</text>
                </svg>
              </a>
              <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook Solid Intertech" title="Facebook">
                <Facebook size={31} fill="white" strokeWidth={0} aria-hidden="true"/>
              </a>
              <a href={tel(company.heroPhone)} aria-label={t("โทร "+company.heroPhone, "Call "+company.heroPhone)} title={company.heroPhone}>
                <Phone aria-hidden="true" size={23} fill="white" stroke="white" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap homePair">
        <div>
          <small>{t("เกี่ยวกับเรา")}</small>
          <h2>
            {t("บริษัท โซลิด อินเตอร์เทค จำกัด", "Solid Intertech Co., Ltd.")}
          </h2>
          <p>
            {t(
              "เริ่มดำเนินงานในปี พ.ศ. 2550 ให้บริการด้านระบบบำบัดน้ำเสียและระบบประปา ตั้งแต่การสำรวจหน้างาน เลือกปั๊มและอุปกรณ์ ไปจนถึงติดตั้งและบำรุงรักษา โดยมีสำนักงานที่สมุทรปราการและภูเก็ต",
              "Established in 2007, Solid Intertech provides wastewater treatment and water supply services from Samut Prakan and Phuket, from site surveys and equipment selection to installation and maintenance.",
            )}
          </p>
          <Link href="/about">
            {t("รู้จักบริษัทและดูผลงาน", "Company profile and projects")} →
          </Link>
        </div>
        <img loading="lazy" src="/22.jpg" alt={t("ทีมงานที่หน้างาน", "On-site team")} />
      </section>
      <section className="wrap brands">
        <h2>{t("แบรนด์สินค้าที่เราจำหน่าย", "Brands we supply")}</h2>
        <Brands />
      </section>
      <div className="facts">
        <div className="wrap">
          {[
            ["27", t("ปีแห่งประสบการณ์", "Years of experience")],
            ["150", t("โครงการที่สำเร็จ", "Completed projects")],
            ["500", t("เครื่องจักรที่ส่งมอบ", "Machines delivered")],
            ["10", t("แบรนด์พาร์ทเนอร์", "Partner brands")],
          ].map(([v, l]) => (
            <div key={l}>
              <SlotNumber value={v} />
              {l}
            </div>
          ))}
        </div>
        <div className="sample">
          {t(
            "จำนวนโครงการ เครื่องจักร และแบรนด์เป็นตัวเลขตัวอย่าง",
            "Project, machine and brand counts are illustrative.",
          )}
        </div>
      </div>
      <section className="wrap homeServices" id="services">
        <small>Our Services</small>
        <h2>{t("บริการของเรา", "Our services")}</h2>
        <div>
          {services.map(({id,en,th,scope,homePhoto}) => (
            <Link key={en} href={"/services?service="+id}>
              <img loading="lazy"
                src={homePhoto}
                alt=""
              />
              <h3>{t(th, en)}</h3>
              <p>{t(scope)}</p>
              <b>{t("ดูรายละเอียด", "Learn more")} →</b>
            </Link>
          ))}
        </div>
      </section>
      <section className="process">
        <div className="wrap">
          <div className="solutionIntro">
            <div>
              <small>Our Solution</small>
              <h2>
                {t(
                  "บริการระบบบำบัดน้ำเสียครบวงจร",
                  "Wastewater treatment services",
                )}
                <br />
                {t(
                  "ตั้งแต่ออกแบบจนถึงหลังการขาย",
                  "From design to after-sales care",
                )}
              </h2>
            </div>
            <div>
              <p>
                {t(
                  "ทีมวิศวกรของโซลิด อินเตอร์เทค ช่วยประเมินปัญหาหน้างาน ออกแบบระบบ เลือกปั๊มและอุปกรณ์ พร้อมติดตั้งและดูแลหลังส่งมอบ",
                  "Our engineers assess your site, design the system, select and install equipment, and provide ongoing maintenance.",
                )}
              </p>
              <Link className="btn" href="/about">
                {t("เกี่ยวกับเรา")} <ArrowRight size={20} />
              </Link>
            </div>
          </div>
          <ol>
            {steps.map(([th, en, d, e], i) => (
              <li key={en}>
                <strong>0{i + 1}</strong>
                <div>
                  <h3>{t(th, en)}</h3>
                  <p>{t(d, e)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap homePair repair">
        <div>
          <h2>
            {t(
              "บริการขายและซ่อมปั๊มน้ำเสีย",
              "Wastewater pump sales and repairs",
            )}
          </h2>
          <p>
            {t(
              "ปั๊มหยุดทำงานหรือสูบน้ำได้น้อยลง ส่งรูปป้ายรุ่นพร้อมอาการที่พบให้ทีมงานประเมินการซ่อมหรือเทียบรุ่นทดแทน",
              "If your pump stops or flow drops, send the nameplate and symptoms so we can assess repairs or suggest a replacement.",
            )}
          </p>
          <QuoteLink topic={serviceById("supply").slug}>
            {t("ปรึกษาทีมงาน", "Ask our team")}
          </QuoteLink>
        </div>
        <img loading="lazy" src="/23.jpg" alt={t("ระบบสูบน้ำ", "Pump installation")} />
      </section>
      <section className="wrap featuredProducts">
        <small>Our Products</small>
        <h2>{t("สินค้าแนะนำ", "Featured products")}</h2>
        <div>
          {data.map(({img,th,en,slug}) => (
            <Link key={en} href={"/"+slug}>
              <img loading="lazy" src={"/" + img + ".jpg"} alt={t(th, en)} />
              <h3>{t(th, en)}</h3>
            </Link>
          ))}
        </div>
        <Link className="btn" href="/products">
          {t("ดูสินค้าทั้งหมด", "View all products")} →
        </Link>
      </section>
      <section className="book">
        <div className="wrap">
          <h2>{t("แคตตาล็อกสินค้า", "Product catalogue")}</h2>
          <Link className="btn" href="/catalog">
            {t("เปิดแคตตาล็อก", "Open catalogue")} →
          </Link>
        </div>
      </section>
    </main>
  );
}
