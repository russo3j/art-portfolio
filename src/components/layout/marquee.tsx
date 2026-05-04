export function Marquee() {
  return (
    <div className="border-b border-border py-5 overflow-hidden bg-white">
      <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="text-xs font-mono text-muted uppercase tracking-[0.3em] mx-8"
          >
            Concept Art · Digital Painting · 3D Rendering · Sci-Fi Visualization · Technical Illustration · Graphic Realism
          </span>
        ))}
      </div>
    </div>
  );
}
