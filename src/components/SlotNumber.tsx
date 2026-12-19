"use client";

import { useEffect, useRef } from "react";

export default function SlotNumber({ value }: { value: string }) {
  const number = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = number.current;
    if (!el || !window.IntersectionObserver) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.55) return;
      observer.disconnect();
      if (motion.matches) return;
      el.querySelectorAll(".digitTrack").forEach((track, i) => {
        track.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(calc(1em - 100%))" }],
          { duration: 1250 + i * 180, easing: "cubic-bezier(.18,.55,.22,1)" }
        );
      });
    }, { threshold: 0.55 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <strong ref={number}>
      <span className="sr-only">{value}+</span>
      {Array.from(value, (digit, i) => (
        <span key={i} className="digitWindow" aria-hidden="true">
          <span className="digitTrack">
            {Array.from({length: 21 + i * 3}, (_, j) => (
              <span key={j}>{(Number(digit) + j + 10 - i * 3) % 10}</span>
            ))}
          </span>
        </span>
      ))}
      <span className="statPlus" aria-hidden="true">+</span>
    </strong>
  );
}
