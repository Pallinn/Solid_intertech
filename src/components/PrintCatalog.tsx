"use client";
import {offices,company} from '@/constants/company'
import { data } from "@/constants/content";
import { useTranslator } from "@/components/Language";
import Link from "next/link";
export default function Catalogue() {
  const t = useTranslator();
  return (
    <main className="wrap sheet">
      <h1>{company.name}</h1>
      <h2>{t("แคตตาล็อกสินค้า", "Product catalogue")}</h2>
      <button className="btn" onClick={() => window.print()}>
        {t("พิมพ์ / บันทึก PDF", "Print / Save PDF")}
      </button>
      {data.map(({img,th,en,text:d,slug,info}) => (
        <Link key={en} href={"/"+slug}>
          <img src={"/" + img + ".jpg"} alt={en} />
          <div>
            <h3>{t(th, en)}</h3>
            <p>{t(d)}</p>
            <b>
              {t("ข้อมูลที่ใช้สอบถาม", "Enquiry details")} · {t(info)}
            </b>
          </div>
        </Link>
      ))}
      <p>{offices[0].phones[0]} · {offices[0].email}</p>
    </main>
  );
}
