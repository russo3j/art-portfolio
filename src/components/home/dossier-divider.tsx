"use client";

import { useEffect, useRef, useState } from "react";
import { PageBarcode } from "@/components/ui/page-barcode";
import { DeclassifyReveal } from "./declassify-reveal";

export function DossierDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [arrowState, setArrowState] = useState<"idle" | "flashing" | "gone">("idle");
  const hasScrolled = useRef(false);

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

  // Listen for scroll — flash then hide arrows
  useEffect(() => {
    const handleScroll = () => {
      if (hasScrolled.current) return;
      if (window.scrollY > 50) {
        hasScrolled.current = true;
        setArrowState("flashing");
        setTimeout(() => setArrowState("gone"), 300);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.6s ease",
      }}
    >
      <div className="border-y border-dashed border-border py-5 px-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-6">
          <div className="hidden sm:block shrink-0 scale-x-[-1] scale-125 origin-center">
            <PageBarcode code="CL2-ARCHIVE" />
          </div>

          <p className="text-sm font-mono font-bold text-muted uppercase tracking-[0.3em] text-center whitespace-nowrap">
            {visible && (
              <DeclassifyReveal delay={200} spread={200} glitchDuration={200}>
                <span>[ </span>
                <span>Selected </span>
                <span>Works </span>
                <span>— </span>
                <span>Clearance </span>
                <span>Level </span>
                <span>2 </span>
                <span>]</span>
              </DeclassifyReveal>
            )}
          </p>

          <div className="hidden sm:block shrink-0 scale-125 origin-center">
            <PageBarcode code="CL2-ARCHIVE" />
          </div>
        </div>
      </div>

      {/* Blinking arrows */}
      {arrowState !== "gone" && (
        <div className="flex justify-between items-center max-w-xs sm:max-w-sm mx-auto pt-5 pb-2 px-4">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="text-foreground text-sm"
              style={{
                animation:
                  arrowState === "flashing"
                    ? "text-flash-highlight 300ms linear"
                    : "terminal-blink 1.5s step-end infinite",
              }}
            >
              ▼
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
