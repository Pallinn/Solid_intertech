import {pageMeta} from '@/lib/seo'
export function generateMetadata(){return pageMeta('/article')}
import {company,offices} from '@/constants/company'
import {getTranslator} from '@/lib/serverLanguage'
import {Header} from '@/components/Shell'
import Link from 'next/link'
import {data} from '@/constants/content'
import Posts from '@/components/Posts'
import {Share} from '@/components/GuideControls'
export default async function Guide(){
 const t=await getTranslator()
 return <><div className="site"><Header/></div><div id="top" className="guide"><main>
<section className="hero"><div className="wide">
<div className="meta"><Link href="/blog">{t("บทความ")}</Link> <span> / </span>{t(" ระบบบำบัดน้ำเสีย")}</div>
<h1>{t("รู้จัก 6 อุปกรณ์สำคัญ")}<br/><em>{t("ในระบบบำบัดน้ำเสีย")}</em></h1>
<p>{t("ตั้งแต่สูบน้ำเข้าไปจนถึงควบคุมระดับน้ำ มาดูกันว่า")}<br/>{t("อุปกรณ์แต่ละชนิดทำหน้าที่อะไร และเลือกใช้อย่างไร")}</p>
<div className="author">SOLID INTERTECH <span>•</span>{t(" อ่านประมาณ 3 นาที")}</div>
</div></section>
<div className="wide layout">
<aside><div className="toc"><strong>{t("สารบัญบทความ")}</strong>
<Link href="#start">{t("ก่อนเลือกอุปกรณ์")}</Link>
<Link href="#equipment">{t("อุปกรณ์ทั้ง 6 ชนิด")}</Link>
<Link href="#choose">{t("วิธีเลือกให้เหมาะกับหน้างาน")}</Link>
<Link href="#faq">{t("คำถามที่พบบ่อย")}</Link>
<Share/></div></aside>
<article>
<h2 id="start">{t("ก่อนเลือกอุปกรณ์ ต้องรู้จักน้ำเสียของเราก่อน")}</h2>
<p>{t("น้ำเสียจากครัวมักมีไขมันปะปน ส่วนน้ำจากบ่อพักอาจมีตะกอนและเศษวัสดุ แม้จะสูบน้ำปริมาณเท่ากัน ปั๊มที่เหมาะกับสองหน้างานนี้ก็อาจต่างกัน ลองเริ่มจากดูว่าน้ำมาจากไหน มีอะไรปนอยู่ และต้องส่งน้ำไปที่ใด")}</p>
<h2 id="equipment">{t("6 อุปกรณ์ในระบบบำบัดน้ำเสียของ SOLID")}</h2>
<div id="items">{data.map(({img,th:title,en,text,slug},i)=><section key={en} id={"item"+(i+1)}><img src={"/"+img+".jpg"} alt={t(title)}/><div><small>0{i+1} / {en}</small><h3>{t(title)}</h3><p>{t(text)}</p><Link href={"/"+slug}>{t("ดูรายละเอียดสินค้า →")}</Link></div></section>)}</div>
<h2 id="choose">{t("เลือกอย่างไรให้เหมาะกับหน้างาน?")}</h2>
<p>{t("ถ้าน้ำล้นบ่อช่วงที่ใช้น้ำมาก ให้บันทึกช่วงเวลา ปริมาณน้ำเข้า ระดับน้ำที่ปั๊มเริ่มทำงาน และระยะส่งน้ำ หากปัญหาเกิดในบ่อเติมอากาศ ให้เตรียมข้อมูลความลึกของบ่อ จำนวนหัวจ่าย และรุ่นเครื่องเติมอากาศเดิมไว้ด้วย")}</p>
<blockquote>{t("สรุปง่าย ๆ เลือกปั๊มจากลักษณะน้ำและระยะส่ง เลือกชุดเติมอากาศจากความต้องการออกซิเจนของบ่อ และวางระบบควบคุมตามระดับน้ำที่ต้องการ")}</blockquote>
<h2 id="faq">{t("คำถามที่พบบ่อย")}</h2>
<details><summary>{t("ต้องใช้ทั้ง 6 ชนิดในระบบเดียวกันไหม?")}</summary><p>{t("ขึ้นอยู่กับขั้นตอนบำบัดและการไหลของน้ำ เช่น หากน้ำไหลไปยังบ่อถัดไปได้ด้วยแรงโน้มถ่วง จุดนั้นอาจไม่ต้องใช้ปั๊มส่งน้ำ")}</p></details>
<details><summary>{t("ปั๊มจุ่มกับปั๊มหอยโข่งต่างกันอย่างไร?")}</summary><p>{t("คำว่าปั๊มจุ่มบอกวิธีติดตั้ง ส่วนปั๊มหอยโข่งบอกหลักการทำงาน ปั๊มจุ่มหลายรุ่นใช้แรงเหวี่ยงเช่นกัน จึงควรดูข้อกำหนดของรุ่นและขนาดของแข็งที่ผ่านได้")}</p></details>
<details><summary>{t("เปลี่ยนเฉพาะหัวจ่ายอากาศได้ไหม?")}</summary><p>{t("ทำได้เมื่อขนาดข้อต่อ อัตราลม และแรงดันที่ต้องการเข้ากับระบบเดิม ควรตรวจสเปกของเครื่องเป่าลมร่วมด้วย")}</p></details>
<details><summary>{t("ขอใบเสนอราคาต้องเตรียมอะไรบ้าง?")}</summary><p>{t("ส่งรูปหน้างาน รูปป้ายรุ่นเดิม จำนวนที่ต้องการ และข้อมูลการใช้งานให้ทีม SOLID ผ่าน LINE หรืออีเมลด้านล่าง")}</p></details>
<section id="quote"><h2>{t("ปรึกษาทีม SOLID Intertech")}</h2><p>{t("ออกแบบ ติดตั้ง และดูแลระบบบำบัดน้ำเสีย พร้อมจัดหาและซ่อมปั๊ม")}</p>
<Link className="button" href="/contact#form">{t("ขอใบเสนอราคา ↗")}</Link> <Link href="/contact#phone">{t("โทร ","Call ")+offices[0].phones[0]}</Link></section>
</article></div>
<section className="related wide"><h2>{t("อ่านต่อในเรื่องที่เกี่ยวข้อง")}</h2><div id="more"><Posts related/></div></section>
</main>
<footer id="contact"><div className="wide">
<div><b>{company.name}</b><p>{t("สำนักงานใหญ่ • สมุทรปราการ")}</p><Link href="/contact#phone">{company.mainRange}</Link><Link href="/contact#email">{offices[0].email}</Link></div>
<div><b>{t("สาขาภูเก็ต")}</b><Link href="/contact#phone">{offices[1].phones[0]}</Link><Link href="/contact#email">{offices[1].email}</Link></div>
<div><b>{t("สินค้าและบริการ")}</b><Link href="#equipment">{t("อุปกรณ์บำบัดน้ำเสีย")}</Link><Link href="/products">{t("แคตตาล็อกสินค้า")}</Link><Link href="/blog">{t("บทความทั้งหมด")}</Link></div>
<div><b>{t("ช่องทางติดต่อ")}</b><Link href="/contact#line">LINE @solidintertech</Link><Link href="/contact#facebook">Facebook ↗</Link><Link href="#top">{t("กลับขึ้นด้านบน ↑")}</Link></div>
</div></footer></div></>}
