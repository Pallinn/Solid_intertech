import {getTranslator} from '@/lib/serverLanguage'
import Gallery from './Gallery'
export default async function Company(){
 const t=await getTranslator()
 return <>
<section className="wrap why"><div><h2>WHY SOLID ?</h2>
<ul><li>{t("ใส่ใจบริการทุกขั้นตอน ตั้งแต่ครั้งแรกที่สอบถาม-จบงาน")}</li><li>{t("โดยผู้เชี่ยวชาญทางด้านมลพิษทางน้ำยาวนากว่า 20 ปี")}</li><li>{t("ให้คำปรึกษาตลอดในทุกวันและเวลาทำการ")}</li><li>{t("ทีมวิศวกรเข้าตรวจและดูแลหน้างานเสมอ")}</li><li>{t("สินค้านำเข้าและได้มาตรฐานที่เกี่ยวข้องกับการบำบัดน้ำเสียทุกชนิด")}</li></ul></div><div></div></section>
<Gallery/></>}
