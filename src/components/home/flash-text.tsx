"use client";

import { useState, useCallback, useRef, useEffect, useMemo } from "react";

const REVEAL_DURATION = 800; // total reveal window in ms
const TICK_INTERVAL = 50; // flicker speed

interface CharState {
  visible: boolean;
  flickering: boolean;
}

export function FlashText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const text = typeof children === "string" ? children : String(children);
  const [flashing, setFlashing] = useState(false);
  const [revealing, setRevealing] = useState(true);
  const [chars, setChars] = useState<CharState[]>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const charTimings = useMemo(
    () =>
      text.split("").map((ch) => {
        if (ch === " ") return { revealAt: 0, resolveAt: 0 };
        const revealAt = Math.random() * REVEAL_DURATION * 0.5;
        const resolveAt = revealAt + 150 + Math.random() * (REVEAL_DURATION * 0.5);
        return { revealAt, resolveAt };
      }),
    [text]
  );

  useEffect(() => {
    setRevealing(true);
    setChars(
      text.split("").map((ch) => ({
        visible: ch === " ",
        flickering: false,
      }))
    );

    const startTime = performance.now();

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const maxResolve = Math.max(...charTimings.map((t) => t.resolveAt));

      if (elapsed >= maxResolve + 50) {
        setChars(
          text.split("").map(() => ({
            visible: true,
            flickering: false,
          }))
        );
        setRevealing(false);
        clearInterval(interval);
        return;
      }

      setChars(
        text.split("").map((ch, i) => {
          if (ch === " ") return { visible: true, flickering: false };

          const { revealAt, resolveAt } = charTimings[i];

          // Not yet started
          if (elapsed < revealAt) return { visible: false, flickering: false };

          // Resolved — solid and done
          if (elapsed >= resolveAt) return { visible: true, flickering: false };

          // In the flickering phase — randomly toggle visibility
          return {
            visible: Math.random() > 0.4,
            flickering: true,
          };
        })
      );
    }, TICK_INTERVAL);

    return () => clearInterval(interval);
  }, [text, charTimings]);

  // Hover flash (unchanged)
  const handleEnter = useCallback(() => {
    if (revealing) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setFlashing(true);
    timeoutRef.current = setTimeout(() => setFlashing(false), 150);
  }, [revealing]);

  return (
    <span
      className={className}
      onMouseEnter={handleEnter}
      style={{
        animation: flashing ? "text-flash-highlight 150ms linear" : "none",
      }}
    >
      {text.split("").map((ch, i) => (
        <span
          key={i}
          style={{
            opacity: revealing ? (chars[i]?.visible ? 1 : 0) : 1,
          }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}
