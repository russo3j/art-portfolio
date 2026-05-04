"use client";

import Link from "next/link";
import { useState, useCallback, useRef, useEffect } from "react";

export function NavLink({
  href,
  label,
  index,
}: {
  href: string;
  label: string;
  index: string;
}) {
  const [flashing, setFlashing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const timeoutRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (svg) {
      const { width, height } = svg.getBoundingClientRect();
      setDims({ w: width, h: height });
    }
  }, []);

  const halfPerimeter = dims.w + dims.h;

  const r = 6; // corner radius
  // Path 1: mid-left → up → arc top-left → across top → arc top-right → down → mid-right
  const path1 = `M 0,${dims.h / 2} L 0,${r} A ${r},${r} 0 0 1 ${r},0 L ${dims.w - r},0 A ${r},${r} 0 0 1 ${dims.w},${r} L ${dims.w},${dims.h / 2}`;
  // Path 2: mid-right → down → arc bottom-right → across bottom → arc bottom-left → up → mid-left
  const path2 = `M ${dims.w},${dims.h / 2} L ${dims.w},${dims.h - r} A ${r},${r} 0 0 1 ${dims.w - r},${dims.h} L ${r},${dims.h} A ${r},${r} 0 0 1 0,${dims.h - r} L 0,${dims.h / 2}`;

  const clearTimeouts = () => {
    timeoutRef.current.forEach(clearTimeout);
    timeoutRef.current = [];
  };

  const handleEnter = useCallback(() => {
    clearTimeouts();
    setHovered(true);
    setFlashing(true);

    const t1 = setTimeout(() => setFlashing(false), 150);
    timeoutRef.current.push(t1);
  }, []);

  const handleLeave = useCallback(() => {
    clearTimeouts();
    setHovered(false);
    setFlashing(false);
  }, []);

  return (
    <Link
      href={href}
      className="relative inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-muted uppercase tracking-[0.15em] transition-colors duration-150"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* Index number — fades in on hover */}
      <span
        className="font-mono text-[9px] text-foreground/30 transition-opacity duration-200"
        style={{ opacity: hovered ? 1 : 0 }}
      >
        {index}
      </span>

      {/* Label text */}
      <span
        style={{
          color: hovered ? "var(--foreground)" : undefined,
          animation: flashing ? "text-flash 150ms linear" : "none",
        }}
      >
        {label}
      </span>

      {/* Two paths that race from top-left corner in opposite directions, meeting at bottom-right */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {halfPerimeter > 0 && (
          <>
            <path
              d={path1}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{
                strokeDasharray: halfPerimeter,
                strokeDashoffset: hovered ? 0 : halfPerimeter,
                transition:
                  "stroke-dashoffset 350ms cubic-bezier(0.65, 0, 0.35, 1)",
              }}
            />
            <path
              d={path2}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{
                strokeDasharray: halfPerimeter,
                strokeDashoffset: hovered ? 0 : halfPerimeter,
                transition:
                  "stroke-dashoffset 350ms cubic-bezier(0.65, 0, 0.35, 1)",
              }}
            />
          </>
        )}
      </svg>
    </Link>
  );
}
