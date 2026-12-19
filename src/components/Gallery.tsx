"use client";
import { useTranslator } from "@/components/Language";
import { useRef, useState } from "react";
import { X } from "lucide-react";
export default function Gallery({
  certificatesOnly = false,
}: { certificatesOnly?: boolean } = {}) {
  const t = useTranslator();

  const ref = useRef<HTMLDialogElement>(null);
  const [photo, setPhoto] = useState("");
  function images(ids: number[]) {
    return ids.map((id) => {
      const src = "/" + id + (id < 24 ? ".jpg" : ".png");
      return (
        <button
          className="zoom"
          key={id}
          onClick={() => {
            setPhoto(src);
            ref.current?.showModal();
          }}
        >
          <img
            loading="lazy" src={src}
            alt={
              (id < 24 ? t("ผลงาน ") : t("ใบรับรอง ")) +
              (id < 24 ? id - 20 : id - 23)
            }
          />
        </button>
      );
    });
  }
  return (
    <section id="projects" className="gallery">
      {!certificatesOnly && (
        <>
          <h2>{t("ผลงาน การจัดการระบบบำบัดน้ำเสีย")}</h2>
          {images([21, 22, 23])}
        </>
      )}
      <h2>CERTIFICATE</h2>
      <div>{images([24, 25])}</div>
      <div>{images([26, 27, 28])}</div>
      <dialog ref={ref} onClick={() => ref.current?.close()}>
        <button aria-label={t("ปิด")}>
          <X />
        </button>
        {photo && <img src={photo} alt={t("ภาพขยาย")} />}
      </dialog>
    </section>
  );
}
