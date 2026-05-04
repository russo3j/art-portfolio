"use client";

import { useState, useCallback, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DeclassifyReveal } from "./declassify-reveal";
import { PageBarcode } from "@/components/ui/page-barcode";

export function HeroContent() {
  const [done, setDone] = useState(0);
  const [flashing, setFlashing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const flashTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showButton = done >= 1;

  const handleComplete = useCallback(() => {
    setDone((d) => d + 1);
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (flashTimeout.current) clearTimeout(flashTimeout.current);
    setFlashing(true);
    setHovered(true);
    flashTimeout.current = setTimeout(() => setFlashing(false), 100);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (flashTimeout.current) clearTimeout(flashTimeout.current);
    setFlashing(false);
    setHovered(false);
  }, []);

  return (
    <div className="mt-8 mb-12">
      <div className="flex items-center justify-center gap-6 mb-8">
        <div className="scale-x-[-1]">
          <PageBarcode code="01-HERO-RSO" />
        </div>
        <p className="text-base text-foreground font-mono uppercase">
          <DeclassifyReveal delay={300} spread={300} glitchDuration={250} onComplete={handleComplete}>
            <span>Concept Art</span>
            <span> · </span>
            <span>3D Renders</span>
            <span> · </span>
            <span>Digital Painting</span>
          </DeclassifyReveal>
        </p>
        <PageBarcode code="01-HERO-RSO" />
      </div>
      <p className="text-base text-foreground font-mono max-w-lg mx-auto mb-12 leading-relaxed uppercase">
        <DeclassifyReveal delay={300} spread={300} glitchDuration={250} onComplete={handleComplete}>
          <span>Technical digital art </span>
          <span>exploring futuristic </span>
          <span>interfaces, sci-fi </span>
          <span>environments, and the </span>
          <span>intersection of technology </span>
          <span>and imagination.</span>
        </DeclassifyReveal>
      </p>
      <div
        className="flex justify-center mt-4"
        style={{
          opacity: showButton ? 1 : 0,
          transform: showButton ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
      >
        <Link
          href="/gallery"
          className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] border px-8 py-3.5"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            animation: flashing ? "button-flash 100ms linear" : "none",
            color: hovered && !flashing ? "var(--background)" : "var(--foreground)",
            backgroundColor: hovered && !flashing ? "var(--foreground)" : "transparent",
            borderColor: hovered && !flashing ? "var(--foreground)" : "rgba(10,10,10,0.5)",
            transition: flashing ? "none" : "color 0.15s, background-color 0.15s, border-color 0.15s",
          }}
        >
          View Gallery
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
