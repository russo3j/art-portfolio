"use client";

import { useEffect, useState, useMemo } from "react";

const CHARS = "0123456789ABCDEF";
const BAR_COUNT = 24;
const FLICKER_DURATION = 800;
const TICK = 40;

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

export function PageBarcode({ code }: { code?: string }) {
  const [mounted, setMounted] = useState(false);
  const [settled, setSettled] = useState(false);
  const [displayChars, setDisplayChars] = useState("");
  const [barWidths, setBarWidths] = useState<number[]>([]);
  const [barHeights, setBarHeights] = useState<number[]>([]);
  const [barOpacities, setBarOpacities] = useState<number[]>([]);
  const [charOpacities, setCharOpacities] = useState<number[]>([]);

  const finalCode = useMemo(() => {
    if (code) return code;
    return Array.from({ length: 12 }, randomChar).join("");
  }, [code]);

  // Initialize on mount to avoid hydration mismatch
  useEffect(() => {
    const widths = Array.from({ length: BAR_COUNT }, () => 1 + Math.floor(Math.random() * 3));
    setBarWidths(widths);
    setBarHeights(Array.from({ length: BAR_COUNT }, () => Math.random() * 100));
    setBarOpacities(Array.from({ length: BAR_COUNT }, () => 0.15 + Math.random() * 0.2));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const charTimings = finalCode.split("").map(() => ({
      resolveAt: 200 + Math.random() * (FLICKER_DURATION - 200),
    }));

    setSettled(false);
    setDisplayChars(Array.from({ length: finalCode.length }, randomChar).join(""));
    setCharOpacities(Array.from({ length: finalCode.length }, () => 0.3 + Math.random() * 0.5));

    const startTime = performance.now();

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;

      if (elapsed >= FLICKER_DURATION) {
        setDisplayChars(finalCode);
        setCharOpacities(Array.from({ length: finalCode.length }, () => 0.5));
        setBarHeights(Array.from({ length: BAR_COUNT }, () => 100));
        setBarOpacities(Array.from({ length: BAR_COUNT }, () => 0.25));
        setSettled(true);
        clearInterval(interval);
        return;
      }

      setDisplayChars(
        finalCode
          .split("")
          .map((ch, i) => {
            if (elapsed >= charTimings[i].resolveAt) return ch;
            return randomChar();
          })
          .join("")
      );
      setCharOpacities(
        finalCode.split("").map((_, i) =>
          elapsed >= charTimings[i].resolveAt ? 0.5 : 0.3 + Math.random() * 0.5
        )
      );
      setBarHeights(Array.from({ length: BAR_COUNT }, () => Math.random() * 100));
      setBarOpacities(Array.from({ length: BAR_COUNT }, () => 0.15 + Math.random() * 0.2));
    }, TICK);

    return () => clearInterval(interval);
  }, [mounted, finalCode]);

  // Render empty placeholder during SSR, animate on client
  if (!mounted) {
    return <div className="flex items-center gap-3 mt-3 h-4" />;
  }

  return (
    <div className="flex items-center gap-3 mt-3">
      {/* Barcode bars */}
      <div className="flex items-end gap-px h-4">
        {barWidths.map((w, i) => {
          const delay = (i / BAR_COUNT) * 0.6;
          return (
            <div
              key={i}
              style={{
                width: w,
                height: `${barHeights[i] ?? 50}%`,
                backgroundColor: "var(--foreground)",
                opacity: barOpacities[i] ?? 0.2,
                transition: settled ? `height 0.3s ease ${delay}s, opacity 0.3s ease ${delay}s` : "none",
              }}
            />
          );
        })}
      </div>

      {/* Flickering hex code */}
      <span className="font-mono text-[10px] text-muted tracking-[0.2em] uppercase">
        {displayChars.split("").map((ch, i) => (
          <span
            key={i}
            style={{
              opacity: charOpacities[i] ?? 0.5,
            }}
          >
            {ch}
          </span>
        ))}
      </span>
    </div>
  );
}
