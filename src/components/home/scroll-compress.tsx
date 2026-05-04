"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface ScrollCompressProps {
  top: React.ReactNode;
  middle: React.ReactNode;
  bottom: React.ReactNode;
}

export function ScrollCompress({ top, middle, bottom }: ScrollCompressProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Dead zone: nothing happens for the first 150px of scroll (sticky feel)
  const adjusted = Math.max(0, scrollY - 150);
  const progress = Math.min(1, adjusted / 400);

  // Gentle scale-down — recedes into distance
  const scale = 1 - progress * 0.3;
  const fade = Math.max(0, 1 - progress * 1.2);

  return (
    <div
      ref={containerRef}
      style={{
        transform: `scale(${scale})`,
        opacity: fade,
        transformOrigin: "center top",
      }}
    >
      {top}
      {middle}
      {bottom}
    </div>
  );
}
