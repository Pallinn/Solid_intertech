"use client";
import {mail,offices} from '@/constants/company'
import { useTranslator } from "@/components/Language";
import { useState } from "react";
import { Copy } from "lucide-react";
export default function ContactForm({
  subject,
  quote,
}: {
  subject?: string;
  quote?: boolean;
}) {
  const t = useTranslator();

  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      prompt(t("คัดลอกข้อความ"), message);
    }
  }
  return (
    <form
      id="form"
      onInput={() => setMessage("")}
      onSubmit={(e) => {
        e.preventDefault();
        setCopied(false);
        setMessage(
          Array.from(
            new FormData(e.currentTarget).values(),
            (value, i) =>
              [
                t("ชื่อ"),
                t("เบอร์โทร"),
                t("อีเมล"),
                t("บริษัท", "Company"),
                t("หัวข้อ"),
                t("รุ่นและจำนวน", "Model and quantity"),
                t("ข้อความ"),
              ][i] +
              " : " +
              value,
          ).join("\n"),
        );
      }}
    >
      <h2>{quote || subject ? t("ขอใบเสนอราคา") : t("ติดต่อเรา")}</h2>
      <label>
        {t("ชื่อ")}
        <input required name="name" autoComplete="name" />
      </label>
      <label>
        {t("เบอร์โทร")}
        <input type="tel" name="phone" required pattern="[0-9 +\(\)\-]{8,20}" />
      </label>
      <label>
        {t("อีเมล")}
        <input required type="email" name="email" />
      </label>
      <label>
        {t("บริษัท", "Company")}
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        {t("หัวข้อ")}
        <input
          required
          name="subject"
          defaultValue={
            subject
              ? t("ขอใบเสนอราคา ") + t(subject)
              : quote
                ? t("ขอใบเสนอราคา")
                : ""
          }
        />
      </label>
      <label>
        {t("รุ่นและจำนวน (ถ้าทราบ)", "Model and quantity (if known)")}
        <input name="model" />
      </label>
      <label>
        {t("ข้อความ")}
        <textarea required rows={4} name="message"></textarea>
      </label>
      <p>
        {t(
          "ตรวจสอบข้อความแล้วส่งผ่านแอปอีเมลของคุณ",
          "Review the message, then send it from your email app.",
        )}
      </p>
      <button className="btn">{t("ตรวจข้อความ")}</button>
      {message && (
        <div id="preview">
          <pre>{message}</pre>
          <a
            className="btn"
            href={
              mail(offices[0].email)+"?subject=" +
              encodeURIComponent(message.split("\n")[4]) +
              "&body=" +
              encodeURIComponent(message)
            }
          >
            {t("เปิดอีเมล", "Open email")}
          </a>{" "}
          <button type="button" className="btn" onClick={copy}>
            <Copy size={15} /> {copied ? t("คัดลอกแล้ว") : t("คัดลอกข้อความ")}
          </button>
        </div>
      )}
    </form>
  );
}
