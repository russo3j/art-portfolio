"use client";

const blobs = [
  { size: 60, x: "10%", y: "30%", animation: "blob1" },
  { size: 45, x: "85%", y: "25%", animation: "blob2" },
  { size: 50, x: "25%", y: "70%", animation: "blob3" },
  { size: 35, x: "70%", y: "65%", animation: "blob4" },
  { size: 55, x: "50%", y: "20%", animation: "blob5" },
  { size: 40, x: "40%", y: "75%", animation: "blob6" },
  { size: 30, x: "90%", y: "50%", animation: "blob7" },
  { size: 48, x: "5%", y: "55%", animation: "blob8" },
];

export function FluidText() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-[0.05]"
      aria-hidden="true"
    >
      {/* Metaball container: contrast creates the merge/pinch effect */}
      <div
        className="w-full h-full relative"
        style={{
          filter: "contrast(20)",
          backgroundColor: "var(--background)",
        }}
      >
        {/* Main RUSSO text — the dominant lava mass */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-heading font-bold uppercase leading-none text-foreground"
          style={{
            fontSize: "clamp(200px, 28vw, 500px)",
            filter: "blur(8px)",
          }}
        >
          RUSSO
        </div>

        {/* Orbiting blobs */}
        {blobs.map((blob, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-foreground"
            style={{
              width: blob.size,
              height: blob.size,
              left: blob.x,
              top: blob.y,
              filter: "blur(8px)",
              animation: `${blob.animation} ${10 + i * 1.5}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
