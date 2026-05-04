import type { Metadata } from "next";
import { FlashText } from "@/components/home/flash-text";
import { PageBarcode } from "@/components/ui/page-barcode";
import { DeclassifyReveal } from "@/components/home/declassify-reveal";
import { ShowcaseItem } from "@/components/home/showcase-item";


export const metadata: Metadata = {
  title: "Gallery",
};

const works = [
  { id: 1, title: "NEURAL INTERFACE 01", medium: "Digital / 3D Render", year: 2024, image: "/images/gallery/russoart05.jpg", contain: false },
  { id: 2, title: "ORBITAL DECAY", medium: "Digital Painting", year: 2024, image: "/images/gallery/russoart06.jpg", contain: false },
  { id: 3, title: "SYNTHETIC VISION", medium: "Concept Art", year: 2024, image: "/images/gallery/russoart07.jpg", contain: false },
  { id: 4, title: "CHROMATIC DRIFT", medium: "Digital / Mixed Media", year: 2025, image: "/images/gallery/russoart08.jpg", contain: false },
  { id: 5, title: "HYDRAULIC STUDY I", medium: "3D Render / Photorealism", year: 2025, image: "/images/gallery/bolt1.jpg", contain: true },
  { id: 6, title: "HYDRAULIC STUDY II", medium: "3D Render / Photorealism", year: 2025, image: "/images/gallery/bolt2.jpg", contain: true },
  { id: 7, title: "HYDRAULIC STUDY III", medium: "3D Render / Photorealism", year: 2025, image: "/images/gallery/bolt3.jpg", contain: true },
  { id: 8, title: "PAUSE THE PULSE", medium: "3D Render / Graphic Design", year: 2025, image: "/images/gallery/pausethepulse1.jpg", contain: true },
  { id: 9, title: "CELLULAR CHROME", medium: "3D Render / Mixed Media", year: 2025, image: "/images/gallery/pausethepulse2.jpg", contain: true },
];

export default function GalleryPage() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-px bg-foreground" />
          <FlashText className="text-xs font-mono text-muted uppercase tracking-[0.3em]">
            Archive
          </FlashText>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-1">
          <FlashText>Gallery</FlashText>
        </h1>
        <PageBarcode code="02-ARCHIVE-GLR" />
        <p className="text-muted text-sm mb-16 max-w-lg">
          <DeclassifyReveal delay={300} spread={300} glitchDuration={250}>
            <span>Complete </span>
            <span>collection </span>
            <span>of </span>
            <span>digital </span>
            <span>works </span>
            <span>spanning </span>
            <span>concept </span>
            <span>art, </span>
            <span>3D </span>
            <span>renders, </span>
            <span>and </span>
            <span>technical </span>
            <span>illustrations.</span>
          </DeclassifyReveal>
        </p>

        <div className="space-y-8">
          {works.map((work, i) => (
            <ShowcaseItem key={work.id} work={work} index={i} total={works.length} contain={work.contain} />
          ))}
        </div>
      </div>
    </section>
  );
}
