import {pageMeta} from '@/lib/seo'
export function generateMetadata(){return pageMeta('/about')}
import { getTranslator } from "@/lib/serverLanguage";
import Gallery from "@/components/Gallery";
import "./about.css";
export default async function About() {
  const t = await getTranslator();
  return (
    <main className="solidAbout">
      <section className="aboutLead">
        <div className="aboutIntro">
          <div className="aboutCopy">
            <h1>
              {t("บริษัท โซลิด อินเตอร์เทค จำกัด", "Solid Intertech Co., Ltd.")}
            </h1>
            <blockquote>
              {t(
                "“เราพัฒนาบริการให้ตอบโจทย์ผู้ใช้งาน เพื่อคุณภาพชีวิตและสิ่งแวดล้อมที่ดีขึ้น”",
                "“We shape our services around our customers’ needs to improve quality of life and protect the environment.”",
              )}
            </blockquote>
            <p>
              {t(
                "บริษัท โซลิด อินเตอร์เทค จำกัด จดทะเบียนในปี พ.ศ. 2550 ให้บริการออกแบบ ติดตั้ง และดูแลระบบบำบัดน้ำเสียและระบบประปาสำหรับโครงการภาครัฐและเอกชน",
                "Established in 2007, Solid Intertech designs, installs and maintains wastewater treatment and water supply systems for public and private projects.",
              )}
            </p>
            <p>
              {t(
                "ทีมงานสำรวจพื้นที่และประเมินปริมาณน้ำก่อนเลือกปั๊มและถังบำบัดให้เหมาะกับแต่ละโครงการ เราดูแลทั้งงานเดินท่อ ติดตั้งอุปกรณ์ วางระบบไฟฟ้าควบคุม และบำรุงรักษาหลังส่งมอบ",
                "We assess site conditions and flow before selecting pumps and treatment tanks. Our work includes piping, equipment installation, electrical controls and maintenance after handover.",
              )}
            </p>
          </div>
        </div>
        <div className="aboutHistory">
          <p>
            {t(
              "โซลิดเริ่มต้นในปี พ.ศ. 2546 ในนาม หจก. โซลิด เซลส์แอนด์เซอร์วิส ให้บริการงานระบบน้ำเสียภายใต้แนวคิด All Service of Wastewater Plant ต่อมาได้ขยายงานไปสู่การให้คำปรึกษา วางแผน ออกแบบทางวิศวกรรม และควบคุมงานก่อสร้าง ทั้งด้านสิ่งแวดล้อม สุขาภิบาล โยธา และโครงสร้าง เมื่อจดทะเบียนเป็นบริษัท โซลิด อินเตอร์เทค จำกัด ในปี พ.ศ. 2550 จึงนำแนวคิด Total Wastewater Plant มาใช้ เพื่อดูแลโครงการได้ตั้งแต่การออกแบบจนถึงการส่งมอบระบบพร้อมใช้งาน",
              "Solid began in 2003 as Solid Sales and Service Limited Partnership, specialising in wastewater treatment. The team expanded into consulting, planning, engineering design and construction supervision across environmental, sanitary, civil and structural disciplines. In 2007 the business registered as Solid Intertech and adopted the Total Wastewater Plant approach to deliver turnkey projects.",
            )}
          </p>
        </div>
      </section>
      <div className="partnerOverview">
        <section className="partnerPanel">
          <b>SOLID</b>
          <h2>OUR PARTNER</h2>
          <div className="partnerRow">
            {[
              "Tsurumi Pump",
              "ShinMaywa",
              "Kawamoto Pump Asia",
              "ShinMaywa",
            ].map((name, i) => (
              <img key={i} src={"/about/" + (i + 4) + ".png"} alt={name} />
            ))}
          </div>
        </section>
        <section className="aboutStrip">
          {[
            ["a29ae53d1cc98dae", "Guarantee", "19 years of experience"],
            ["16a545debbc29bef", "2500+", "customers accounts"],
            ["16bc3e5577a883e4", "Free", "Consultant"],
          ].map(([icon, title, desc]) => (
            <div key={icon}>
              <img src={"/about/" + icon + ".svg"} alt="" />
              <div>
                <strong>{title}</strong>
                {desc}
              </div>
            </div>
          ))}
        </section>
      </div>
      <Gallery certificatesOnly />
    </main>
  );
}

