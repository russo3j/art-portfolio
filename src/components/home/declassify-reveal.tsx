"use client";

import React, { useEffect, useState, useRef } from "react";

const TICK = 30;

interface LineState {
  offsetX: number;
  barOn: boolean;
  revealed: boolean;
}

export function DeclassifyReveal({
  children,
  delay = 600,
  spread = 400,
  glitchDuration = 400,
  onComplete,
}: {
  children: React.ReactNode;
  delay?: number;
  spread?: number;
  glitchDuration?: number;
  onComplete?: () => void;
}) {
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const childArray = React.Children.toArray(children);
  const countRef = useRef(childArray.length);
  countRef.current = childArray.length;

  // Each child gets a random start time within [delay, delay + spread]
  // Generated client-side to avoid hydration mismatch
  const [offsets, setOffsets] = useState<number[]>(() =>
    Array.from({ length: childArray.length }, () => delay + spread * 0.5)
  );

  const [markerTraits, setMarkerTraits] = useState<
    { rotate: number; scaleY: number; borderRadius: string; topInset: number }[]
  >(() =>
    Array.from({ length: childArray.length }, () => ({
      rotate: 0,
      scaleY: 1,
      borderRadius: "1px",
      topInset: 0,
    }))
  );

  useEffect(() => {
    setOffsets(
      Array.from({ length: childArray.length }, () => delay + Math.random() * spread)
    );
    setMarkerTraits(
      Array.from({ length: childArray.length }, () => ({
        rotate: (Math.random() - 0.5) * 1.5,
        scaleY: 0.85 + Math.random() * 0.35,
        borderRadius: `${1 + Math.random() * 2}px`,
        topInset: Math.random() * -1,
      }))
    );
  }, [childArray.length, delay, spread]);

  const [lines, setLines] = useState<LineState[]>(() =>
    childArray.map(() => ({ offsetX: 0, barOn: true, revealed: false }))
  );

  useEffect(() => {
    const count = countRef.current;

    setLines(
      Array.from({ length: count }, () => ({
        offsetX: 0,
        barOn: true,
        revealed: false,
      }))
    );

    const startTime = performance.now();

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;

      setLines(
        Array.from({ length: count }, (_, i) => {
          const lineStart = offsets[i];
          const lineEnd = lineStart + glitchDuration;

          // Before this chunk's turn — solid bar with subtle jitter
          if (elapsed < lineStart) {
            return {
              offsetX: Math.random() * 2 - 1,
              barOn: true,
              revealed: false,
            };
          }

          // After glitch — fully revealed
          if (elapsed >= lineEnd) {
            return { offsetX: 0, barOn: false, revealed: true };
          }

          // Glitch phase — binary strobe
          const progress = (elapsed - lineStart) / glitchDuration;
          const offChance = 0.2 + progress * 0.6;

          return {
            offsetX: (Math.random() * 16 - 8) * (1 - progress * 0.6),
            barOn: Math.random() > offChance,
            revealed: false,
          };
        })
      );

      // Stop when all chunks are done
      const maxEnd = Math.max(...offsets) + glitchDuration;
      if (elapsed >= maxEnd) {
        clearInterval(interval);
        onCompleteRef.current?.();
      }
    }, TICK);

    return () => clearInterval(interval);
  }, [offsets, glitchDuration]);

  return (
    <>
      {childArray.map((child, i) => (
        <span
          key={i}
          style={{
            position: "relative",
            overflow: "hidden",
            display: "inline",
          }}
        >
          {child}
          {!lines[i]?.revealed && (
            <span
              style={{
                position: "absolute",
                inset: 0,
                top: markerTraits[i]?.topInset ?? 0,
                backgroundColor: "var(--foreground)",
                opacity: (lines[i]?.barOn ?? true) ? 1 : 0,
                transform: `translateX(${lines[i]?.offsetX ?? 0}px) rotate(${markerTraits[i]?.rotate ?? 0}deg) scaleY(${markerTraits[i]?.scaleY ?? 1})`,
                borderRadius: markerTraits[i]?.borderRadius ?? "1px",
                display: "block",
              }}
            />
          )}
        </span>
      ))}
    </>
  );
}
