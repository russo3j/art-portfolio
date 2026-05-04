"use client";

const CROSS_SIZE = 40;
const THICKNESS = 3;
const RADIUS = 3;

function Cross({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className ?? ""}`}>
      <svg
        width={CROSS_SIZE}
        height={CROSS_SIZE}
        viewBox={`0 0 ${CROSS_SIZE} ${CROSS_SIZE}`}
        fill="none"
        className="animate-[cross-tick_3s_cubic-bezier(0.4,0,0.2,1)_infinite]"
      >
        {/* Vertical bar */}
        <rect
          x={(CROSS_SIZE - THICKNESS) / 2}
          y={0}
          width={THICKNESS}
          height={CROSS_SIZE}
          rx={RADIUS}
          fill="currentColor"
        />
        {/* Horizontal bar */}
        <rect
          x={0}
          y={(CROSS_SIZE - THICKNESS) / 2}
          width={CROSS_SIZE}
          height={THICKNESS}
          rx={RADIUS}
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

export function CornerCrosses() {
  return (
    <>
      <Cross className="absolute top-6 left-6 z-10 text-foreground" />
      <Cross className="absolute top-6 right-6 z-10 text-foreground" />
    </>
  );
}
