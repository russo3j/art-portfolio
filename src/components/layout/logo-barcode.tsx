"use client";

import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import Link from "next/link";

const BAR_COUNT = 20;

export function LogoBarcode() {
  const containerRef = useRef<HTMLAnchorElement>(null);
  const [mouseX, setMouseX] = useState(0.5);
  const [hovered, setHovered] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [baseHeights, setBaseHeights] = useState<number[]>([]);
  const [barWidths, setBarWidths] = useState<number[]>([]);

  useEffect(() => {
    setBaseHeights(Array.from({ length: BAR_COUNT }, () => 0.3 + Math.random() * 0.7));
    setBarWidths(Array.from({ length: BAR_COUNT }, () => 1 + Math.floor(Math.random() * 2)));
    setMounted(true);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    setMouseX(Math.max(0, Math.min(1, x)));
  }, []);

  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!hovered) return;
    const interval = setInterval(() => setTick((t) => t + 1), 80);
    return () => clearInterval(interval);
  }, [hovered]);

  const barHeights = useMemo(() => {
    if (!hovered) return baseHeights;
    return baseHeights.map((base, i) => {
      const barPos = i / BAR_COUNT;
      const dist = Math.abs(barPos - mouseX);
      const proximity = Math.max(0, 1 - dist * 3);
      const jitter = Math.random() * 0.4;
      return Math.min(1, base * 0.3 + proximity * 0.7 + jitter * 0.3);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hovered, mouseX, tick, baseHeights]);

  return (
    <Link
      href="/"
      className="relative inline-flex items-center"
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* Barcode bars behind text — only render after mount to avoid hydration mismatch */}
      {mounted && (
        <div
          className="absolute inset-0 flex items-center justify-center gap-px pointer-events-none"
          style={{ opacity: hovered ? 0.2 : 0.08 }}
        >
          {barWidths.map((w, i) => (
            <div
              key={i}
              style={{
                width: w,
                height: `${barHeights[i] * 100}%`,
                backgroundColor: "var(--foreground)",
                transition: hovered ? "none" : "height 0.3s ease",
              }}
            />
          ))}
        </div>
      )}

      {/* RUSSO text */}
      <span className="relative font-heading text-lg font-bold text-foreground tracking-[0.15em] uppercase">
        RUSSO
      </span>
    </Link>
  );
}
