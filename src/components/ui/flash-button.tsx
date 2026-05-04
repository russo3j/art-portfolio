"use client";

import { useState, useCallback, useRef } from "react";
import Link from "next/link";


interface FlashButtonProps {
  href: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
}

export function FlashButton({ href, children, onClick }: FlashButtonProps) {
  const [flashing, setFlashing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const flashTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    <Link
      href={href}
      className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] border px-8 py-3.5"
      onClick={(e) => {
        if (href === "#") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        onClick?.(e);
      }}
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
      {children}
      <span className="text-sm leading-none">▲</span>
    </Link>
  );
}
