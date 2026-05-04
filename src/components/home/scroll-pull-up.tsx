"use client";

import { useEffect, useState, useCallback } from "react";

export function ScrollPullUp({ children }: { children: React.ReactNode }) {
  const [offset, setOffset] = useState(0);

  const handleScroll = useCallback(() => {
    // Pull up by up to 150px as user scrolls the first 300px
    const pull = Math.min(150, window.scrollY * 0.5);
    setOffset(pull);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div
      className="relative z-20 bg-background"
      style={{
        transform: `translateY(-${offset}px)`,
      }}
    >
      {children}
    </div>
  );
}
