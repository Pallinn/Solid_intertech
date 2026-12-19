"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { groups } from "@/constants/groups";

import { productById } from "@/constants/content";
import { useTranslator } from "./Language";
export default function Explore({
  active,
  label,
}: {
  active: boolean;
  label: string;
}) {
  const t = useTranslator(),
    [open, set] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const root = useRef<HTMLDivElement>(null);
  function toggle(v: boolean) {
    clearTimeout(timer.current);
    set(v);
  }
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) toggle(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <div
      className="explore"
      ref={root}
      onMouseEnter={() => {
        if (matchMedia("(hover:hover) and (min-width:1101px)").matches)
          toggle(true);
      }}
      onMouseLeave={() => {
        if (matchMedia("(hover:hover) and (min-width:1101px)").matches)
          timer.current = setTimeout(() => set(false), 240);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          toggle(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          toggle(false);
          root.current?.querySelector("button")?.focus();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) toggle(false);
      }}
    >
      <Link href="/products" aria-current={active ? "page" : undefined}>
        {label}
      </Link>
      <button
        aria-expanded={open}
        aria-label={label}
        aria-controls="exploreList"
        onClick={() => toggle(!open)}
      >
        <ChevronDown size={17} />
      </button>
      {open && (
        <div id="exploreList">
          {groups.map((g) => (
            <div key={g.id}>
              <Link href={"/products?group=" + g.id}>{t(g.th, g.en)}</Link>
              {g.items.map((i) => (
                <Link key={i} href={"/products?type=" + i}>
                  <img src={"/" + productById(i).img + ".jpg"} alt="" />
                  {t(productById(i).th, productById(i).en)}
                </Link>
              ))}
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

