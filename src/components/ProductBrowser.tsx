"use client";
import {listQuery} from '@/lib/productQuery'
import {useEffect, useState, useRef} from 'react'

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { data } from "@/constants/content";
import { groups } from "@/constants/groups";
import { catalog, brandKeys, types } from "@/constants/catalog";
import { useTranslator } from "./Language";

const pageSize = 15;

export default function ProductBrowser() {
  const t = useTranslator();
  const params = useSearchParams();
  const from = listQuery(params.toString())
  const [expanded,setExpanded] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    const key = 'products:' + from
    try {
      const saved = sessionStorage.getItem(key)
      if (!saved) return
      const {y, filters} = JSON.parse(saved)
      if (!Number.isFinite(y)) return
      setExpanded(Boolean(filters))
      const frame = requestAnimationFrame(()=>{
        window.scrollTo(0,y)
        try { sessionStorage.removeItem(key) } catch { /* optional storage */ }
      })
      return ()=>cancelAnimationFrame(frame)
    } catch {
      document.getElementById('productResults')?.scrollIntoView()
    }
  },[from])

  function rememberList() {
    try {
      sessionStorage.setItem('products:'+from,JSON.stringify({y:window.scrollY, filters:expanded}))
    } catch { /* Fallback to the results heading when storage is disabled. */ }
  }
  const query = params.get("q") || "";
  const group = groups.find((g) => g.id === params.get("group"));
  const selected = {
    brand: brandKeys.filter((b) =>
      params.getAll("brand").includes(b.toLowerCase()),
    ),
    type: types.filter((v) =>
      params.has("type")
        ? params.getAll("type").includes(v)
        : group?.items.includes(v),
    ),
  };
  const label = (b: string) =>
    b === "unknown" ? t("ไม่ระบุยี่ห้อ", "Unspecified") : b;
  const options = {
    brand: brandKeys.map((b) => [b, label(b)]),
    type: data.map(p => [p.id,t(p.th,p.en)]),
  };
  const keys = ["brand", "type"] as const;
  function update(key: "brand" | "type" | "q" | "reset", value = "") {
    const url = new URL(location.href);
    const p = url.searchParams;
    p.delete("page");
    if (key === "reset") {
      for (const k of ["q", "type", "brand", "group"]) p.delete(k);
    } else if (key === "q") {
      if (value) p.set("q", value);
      else p.delete("q");
    } else {
      const values = new Set<string>(selected[key]);
      if (values.has(value)) values.delete(value);
      else values.add(value);
      if (key === "type") p.delete("group");
      p.delete(key);
      for (const v of values) p.append(key, v.toLowerCase());
    }
    if (key === "q") window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  }
  const collator = new Intl.Collator(t("th", "en"), {
    numeric: true,
    sensitivity: "base",
  });
  const matches = catalog
    .filter(
      (p) =>
        keys.every(
          (k) => !selected[k].length || selected[k].some((v) => v === p[k]),
        ) &&
        [p.th, p.en, label(p.brand)]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort(
      (a, b) =>
        Number(a.brand === "unknown") - Number(b.brand === "unknown") ||
        collator.compare(a.brand, b.brand) ||
        collator.compare(t(a.th, a.en), t(b.th, b.en)),
    );
  const pages = Math.ceil(matches.length / pageSize);
  const requested = Number(params.get("page"));
  const page = Number.isInteger(requested) && requested > 0 && pages
    ? Math.min(requested, pages) : 1;
  const start = (page - 1) * pageSize;
  function goToPage(next: number) {
    if (next === page) return;
    const url = new URL(location.href);
    if (next === 1) url.searchParams.delete("page");
    else url.searchParams.set("page", String(next));
    window.history.pushState(null, "", url);
    document.getElementById("productResults")?.focus();
    document.getElementById("productResults")?.scrollIntoView();
  }
  return (
      <div className="wrap browse">
        <div className="productTools">
          <div className="searchBox">
            <Search size={22} />
            <input
              type="text"
              aria-label={t("ค้นหาสินค้า", "Search products")}
              placeholder={t(
                "ค้นหาชื่อสินค้าหรือยี่ห้อ",
                "Search by product or brand",
              )}
              value={query}
              onChange={(e) => update("q", e.target.value)}
            />
            {query && (
              <button
                aria-label={t("ล้างคำค้น", "Clear search")}
                onClick={() => update("q")}
              >
                <X size={18} />
              </button>
            )}
          </div>
          <button className="filterToggle" ref={trigger} aria-expanded={expanded} aria-controls="filters" onClick={()=>setExpanded(!expanded)}>
            {t("ตัวกรอง","Filters")} ({selected.type.length+selected.brand.length})
          </button>
        </div>
        <aside id="filters" className="catalogFilters" data-expanded={expanded}
          onKeyDown={event=>{if(event.key==='Escape' && expanded){setExpanded(false);trigger.current?.focus()}}}>
          <div>
            <h2>{t("ตัวกรอง", "Filters")}</h2>
            <button type="button" onClick={() => update("reset")}>
              {t("ล้างทั้งหมด", "Clear all")}
            </button>
          </div>
          {keys.map((k) => (
            <fieldset key={k}>
              <legend>
                {k === "brand"
                  ? t("ยี่ห้อ", "Brand")
                  : t("ประเภทสินค้า", "Product type")}
              </legend>
              {options[k].map(([value, name]) => (
                <label key={value}>
                  <input
                    type="checkbox"
                    name={k}
                    value={value.toLowerCase()}
                    checked={selected[k].some((x) => x === value)}
                    onChange={() => update(k, value)}
                  />
                  {name}
                </label>
              ))}
            </fieldset>
          ))}
          <Link href="/services">
            {t("บริการของเรา", "Our services")} <ArrowRight size={16} />
          </Link>
        </aside>
        <section>
          <div className="resultCount" id="productResults" tabIndex={-1} aria-live="polite">
            {pages > 1
              ? t(`แสดง ${start + 1}–${Math.min(start + pageSize, matches.length)} จาก`, `Showing ${start + 1}–${Math.min(start + pageSize, matches.length)} of`)
              : t("พบ", "Showing")} {matches.length}{" "}
            {t("รายการ", matches.length === 1 ? "product" : "products")} ·{" "}
            {t(
              "เรียงตามยี่ห้อ แล้วตามชื่อสินค้า",
              "Sorted by brand, then product name",
            )}
            <div className="previewNote">
              {t(
                "การจับคู่ยี่ห้อกับประเภทสินค้าเป็นตัวอย่าง โปรดสอบถามรุ่นที่จำหน่าย",
                "Brand and product pairings are illustrative. Contact us for available models.",
              )}
            </div>
          </div>
          <div className="productGrid">
            {matches.slice(start, start + pageSize).map(({ brand, img, th, en, slug }) => (
              <Link
                key={brand+slug}
                onClick={rememberList}
                href={{pathname:'/'+slug, query:{...(brand==='unknown'?{}:{brand:brand.toLowerCase()}),...(from?{from}:{})}}}
              >
                <Image width={348} height={300} sizes="(max-width: 370px) 92vw, (max-width: 760px) 45vw, 280px" src={"/" + img + ".jpg"} alt={t(th, en)} />
                <div>
                  <small>{label(brand)}</small>
                  <h3>{t(th, en)}</h3>
                  <b>
                    {t("ดูรายละเอียด", "View details")} <ArrowRight size={16} />
                  </b>
                </div>
              </Link>
            ))}
          </div>
          {pages > 0 && (
            <div role="navigation" className="productPages" aria-label={t("หน้าสินค้า", "Product pages")}>
              <button disabled={page === 1} onClick={() => goToPage(page - 1)} aria-label={t("หน้าก่อนหน้า", "Previous page")}>
                <ChevronLeft size={18} />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
                <button key={n} aria-current={page === n ? "page" : undefined}
                  aria-label={t("หน้า ", "Page ") + n} onClick={() => goToPage(n)}>{n}</button>
              ))}
              <button disabled={page === pages} onClick={() => goToPage(page + 1)} aria-label={t("หน้าถัดไป", "Next page")}>
                <ChevronRight size={18} />
              </button>
            </div>
          )}
          {!matches.length && (
            <div className="empty">
              <p>{t("ไม่พบสินค้าที่ตรงกับการค้นหา", "No matching products")}</p>
              <button onClick={() => update("reset")}>
                {t("ล้างตัวกรองทั้งหมด", "Clear all filters")}
              </button>
            </div>
          )}
        </section>
      </div>

  );
}


