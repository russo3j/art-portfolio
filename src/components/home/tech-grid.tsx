"use client";

const GRID = 80; // px per cell
const COLS = 14;
const ROWS = 8;
const COORD_LETTERS = "ABCDEFGHIJKLMN";

// Which intersections get crosshair markers (sparse, intentional placement)
const crosshairs = [
  [2, 1], [5, 2], [9, 1], [11, 3], [3, 5], [7, 4], [10, 6], [1, 7], [6, 6], [12, 2],
];

export function TechGrid() {
  const w = COLS * GRID;
  const h = ROWS * GRID;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <svg
        className="absolute top-0 left-0 w-full h-full"
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid lines */}
        {Array.from({ length: COLS + 1 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={i * GRID} y1={0} x2={i * GRID} y2={h}
            stroke="currentColor" strokeWidth="0.5" opacity="0.06"
          />
        ))}
        {Array.from({ length: ROWS + 1 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1={0} y1={i * GRID} x2={w} y2={i * GRID}
            stroke="currentColor" strokeWidth="0.5" opacity="0.06"
          />
        ))}

        {/* Intersection dots */}
        {Array.from({ length: COLS + 1 }).map((_, col) =>
          Array.from({ length: ROWS + 1 }).map((_, row) => (
            <circle
              key={`d${col}-${row}`}
              cx={col * GRID} cy={row * GRID} r="2"
              fill="currentColor" opacity="0.12"
            />
          ))
        )}

        {/* Crosshair markers at select intersections */}
        {crosshairs.map(([col, row]) => {
          const cx = col * GRID;
          const cy = row * GRID;
          const s = 10;
          return (
            <g key={`cr${col}-${row}`} opacity="0.15">
              <line x1={cx - s} y1={cy} x2={cx + s} y2={cy} stroke="currentColor" strokeWidth="0.8" />
              <line x1={cx} y1={cy - s} x2={cx} y2={cy + s} stroke="currentColor" strokeWidth="0.8" />
              <circle cx={cx} cy={cy} r={s - 2} fill="none" stroke="currentColor" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Coordinate labels — top edge */}
        {Array.from({ length: COLS }).map((_, i) => (
          <text
            key={`ct${i}`}
            x={i * GRID + GRID / 2} y={12}
            textAnchor="middle"
            fontSize="8" fontFamily="ui-monospace, monospace"
            fill="currentColor" opacity="0.08"
          >
            {COORD_LETTERS[i]}
          </text>
        ))}

        {/* Coordinate labels — left edge */}
        {Array.from({ length: ROWS }).map((_, i) => (
          <text
            key={`cl${i}`}
            x={6} y={i * GRID + GRID / 2 + 3}
            fontSize="8" fontFamily="ui-monospace, monospace"
            fill="currentColor" opacity="0.08"
          >
            {String(i + 1).padStart(2, "0")}
          </text>
        ))}

        {/* Corner brackets — top-left */}
        <path d="M4,24 L4,4 L24,4" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.15" />
        {/* Corner brackets — top-right */}
        <path d={`M${w - 4},24 L${w - 4},4 L${w - 24},4`} fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.15" />
        {/* Corner brackets — bottom-left */}
        <path d={`M4,${h - 24} L4,${h - 4} L24,${h - 4}`} fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.15" />
        {/* Corner brackets — bottom-right */}
        <path d={`M${w - 4},${h - 24} L${w - 4},${h - 4} L${w - 24},${h - 4}`} fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.15" />
      </svg>
    </div>
  );
}
