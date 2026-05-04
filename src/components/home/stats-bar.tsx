"use client";

import { useEffect, useRef, useState } from "react";
import { PageBarcode } from "@/components/ui/page-barcode";

const stats = [
  { label: "WORKS", value: "04" },
  { label: "MEDIUM", value: "DIGITAL" },
  { label: "STATUS", value: "ACTIVE" },
  { label: "YEAR", value: "2024–2025" },
];

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="border-y border-border py-5 px-4 overflow-hidden"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.6s ease",
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden sm:block shrink-0 scale-x-[-1]">
          <PageBarcode code="SYS-STATUS" />
        </div>

        <div className="flex items-center justify-center gap-6 sm:gap-10 flex-wrap">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-muted uppercase tracking-[0.2em]">
                {stat.label}:
              </span>
              <span
                className="text-[10px] font-mono text-foreground uppercase tracking-[0.15em]"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.4s ease ${0.3 + i * 0.15}s`,
                }}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        <div className="hidden sm:block shrink-0">
          <PageBarcode code="SYS-STATUS" />
        </div>
      </div>
    </div>
  );
}
