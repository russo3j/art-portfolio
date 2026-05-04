"use client";

import { useEffect, useState, useMemo } from "react";

const REVEAL_DURATION = 400;
const TICK_INTERVAL = 40;

interface CharState {
  visible: boolean;
}

export function HeroReveal({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  const [revealing, setRevealing] = useState(true);
  const [chars, setChars] = useState<CharState[]>([]);

  const charTimings = useMemo(
    () =>
      title.split("").map((ch) => {
        if (ch === " ") return { revealAt: 0, resolveAt: 0 };
        const revealAt = Math.random() * REVEAL_DURATION * 0.3;
        const resolveAt = revealAt + 80 + Math.random() * (REVEAL_DURATION * 0.4);
        return { revealAt, resolveAt };
      }),
    [title]
  );

  useEffect(() => {
    setRevealing(true);
    setChars(
      title.split("").map((ch) => ({
        visible: ch === " ",
      }))
    );

    const startTime = performance.now();

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const maxResolve = Math.max(...charTimings.map((t) => t.resolveAt));

      if (elapsed >= maxResolve + 50) {
        setChars(title.split("").map(() => ({ visible: true })));
        setRevealing(false);
        clearInterval(interval);
        return;
      }

      setChars(
        title.split("").map((ch, i) => {
          if (ch === " ") return { visible: true };
          const { revealAt, resolveAt } = charTimings[i];
          if (elapsed < revealAt) return { visible: false };
          if (elapsed >= resolveAt) return { visible: true };
          return { visible: Math.random() > 0.4 };
        })
      );
    }, TICK_INTERVAL);

    return () => clearInterval(interval);
  }, [title, charTimings]);

  return (
    <div>
      <div
        className="text-center font-heading font-bold uppercase leading-[0.9] tracking-tight"
        style={{ fontSize: "clamp(72px, 14vw, 220px)" }}
      >
        {title.split("").map((ch, i) => (
          <span
            key={i}
            style={{
              opacity: revealing ? (chars[i]?.visible ? 1 : 0) : 1,
            }}
          >
            {ch}
          </span>
        ))}
      </div>

      <div>
        {children}
      </div>
    </div>
  );
}
