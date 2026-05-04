import Image from "next/image";
import { HeroReveal } from "@/components/home/hero-reveal";
import { FlashText } from "@/components/home/flash-text";
import { HeroContent } from "@/components/home/hero-content";
import { ScrollCompress } from "@/components/home/scroll-compress";
import { ShowcaseItem } from "@/components/home/showcase-item";
import { DossierDivider } from "@/components/home/dossier-divider";
import { CornerCrosses } from "@/components/ui/corner-crosses";
import { ScrollPullUp } from "@/components/home/scroll-pull-up";
import { FlashButton } from "@/components/ui/flash-button";


const works = [
  { id: 1, title: "NEURAL INTERFACE 01", medium: "Digital / 3D Render", image: "/images/selected_works/russoart03.jpg" },
  { id: 2, title: "ORBITAL DECAY", medium: "Digital Painting", image: "/images/selected_works/russoart05.jpg" },
  { id: 3, title: "SYNTHETIC VISION", medium: "Concept Art", image: "/images/selected_works/russoart06.jpg" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[70vh] flex flex-col justify-start items-center text-center pt-16 sm:pt-24 px-4 sm:px-8 relative overflow-hidden">
        <CornerCrosses />
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover opacity-30 pointer-events-none"
          sizes="100vw"
          priority
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, var(--background) 0%, transparent 25%, transparent 75%, var(--background) 100%)",
          }}
        />
        <div className="relative z-10">
          <ScrollCompress
            top={
              <FlashText className="text-base font-mono text-foreground uppercase tracking-[0.3em] mb-8 inline-block px-1">
                Digital Art &amp; Sci-Fi Concepts
              </FlashText>
            }
            middle={<HeroReveal title="RUSSO" />}
            bottom={<HeroContent />}
          />
        </div>
      </section>

      {/* Content — pulls up into hero on scroll */}
      <ScrollPullUp>
        <DossierDivider />

        {/* Showcase */}
        <section className="py-24 space-y-8">
          {works.map((work, i) => (
            <ShowcaseItem key={work.id} work={work} index={i} total={works.length} />
          ))}

          <div className="flex justify-center pt-16">
            <FlashButton href="#">
              Back to Top
            </FlashButton>
          </div>
        </section>
      </ScrollPullUp>
    </>
  );
}
