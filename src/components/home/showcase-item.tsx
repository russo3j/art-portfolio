"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { PageBarcode } from "@/components/ui/page-barcode";

interface ShowcaseItemProps {
  work: { title: string; medium: string; image: string };
  index: number;
  total: number;
  contain?: boolean;
}

const CORNER = 14;

function CornerMark({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const isTop = position.startsWith("t");
  const isLeft = position.endsWith("l");
  return (
    <svg
      width={CORNER}
      height={CORNER}
      className="absolute text-foreground/40"
      style={{
        top: isTop ? -1 : undefined,
        bottom: !isTop ? -1 : undefined,
        left: isLeft ? -1 : undefined,
        right: !isLeft ? -1 : undefined,
      }}
    >
      <line
        x1={isLeft ? 0 : CORNER}
        y1={isTop ? 0 : CORNER}
        x2={isLeft ? CORNER : 0}
        y2={isTop ? 0 : CORNER}
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <line
        x1={isLeft ? 0 : CORNER}
        y1={isTop ? 0 : CORNER}
        x2={isLeft ? 0 : CORNER}
        y2={isTop ? CORNER : 0}
        stroke="currentColor"
        strokeWidth={1.5}
      />
    </svg>
  );
}

export function ShowcaseItem({ work, index, total, contain }: ShowcaseItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reversed = index % 2 === 1;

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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const padIndex = String(index + 1).padStart(2, "0");
  const barcodeCode = `${padIndex}-${work.title.replace(/\s+/g, "-").slice(0, 10).toUpperCase()}`;

  return (
    <div
      ref={ref}
      className={`flex flex-col md:flex-row items-stretch min-h-[80vh] ${
        reversed ? "md:flex-row-reverse" : ""
      }`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      {/* Framed Image */}
      <div className="relative w-full md:w-[63%] min-h-[50vh] md:min-h-0 flex items-center justify-center p-6 sm:p-10">
        <div className="relative w-full h-full border border-border/60 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
          <Image
            src={work.image}
            alt={work.title}
            fill
            className={contain ? "object-contain" : "object-cover"}
            sizes="(max-width: 768px) 100vw, 60vw"
          />
          {/* Corner marks */}
          <CornerMark position="tl" />
          <CornerMark position="tr" />
          <CornerMark position="bl" />
          <CornerMark position="br" />
        </div>
      </div>

      {/* Data Panel */}
      <div
        className={`w-full md:w-[37%] flex flex-col justify-center px-8 sm:px-12 py-12 md:py-0 ${
          reversed ? "md:items-end md:text-right" : "md:items-start md:text-left"
        }`}
      >
        {/* Index */}
        <span className="font-mono text-6xl font-bold text-foreground/[0.07] leading-none mb-2">
          {padIndex}
        </span>

        {/* Separator */}
        <div className={`w-10 h-px bg-foreground/30 mb-5 ${reversed ? "md:ml-auto" : ""}`} />

        {/* Title */}
        <h3
          className="text-2xl sm:text-3xl font-bold text-foreground uppercase tracking-[0.05em] mb-2"
          style={{ lineHeight: 1.1 }}
        >
          {work.title}
        </h3>

        {/* Medium */}
        <p className="text-[10px] font-mono text-muted uppercase tracking-[0.25em] mb-6">
          {work.medium}
        </p>

        {/* Barcode */}
        <PageBarcode code={barcodeCode} />

        {/* Coordinates */}
        <div className="mt-6 flex items-center gap-3">
          <span className="text-[9px] font-mono text-muted/50 uppercase tracking-[0.2em]">
            {padIndex}.{total} — REF
          </span>
          <div className="w-6 h-px bg-border" />
          <span className="text-[9px] font-mono text-muted/50 uppercase tracking-[0.2em]">
            2024
          </span>
        </div>
      </div>
    </div>
  );
}
