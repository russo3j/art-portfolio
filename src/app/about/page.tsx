import type { Metadata } from "next";
import Image from "next/image";
import { FlashText } from "@/components/home/flash-text";
import { PageBarcode } from "@/components/ui/page-barcode";
import { DeclassifyReveal } from "@/components/home/declassify-reveal";

export const metadata: Metadata = {
  title: "About",
};

const tools = [
  "Photoshop",
  "Blender",
  "ZBrush",
  "Substance Painter",
  "After Effects",
  "Unreal Engine",
];

export default function AboutPage() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-px bg-foreground" />
          <FlashText className="text-xs font-mono text-muted uppercase tracking-[0.3em]">
            Profile
          </FlashText>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-1">
          <FlashText>About</FlashText>
        </h1>
        <PageBarcode code="03-PROFILE-ABT" />
        <div className="mb-12" />

        <div className="flex flex-col md:flex-row gap-12">
          {/* Photo */}
          <div className="w-full md:w-64 shrink-0">
            <div className="aspect-square bg-surface border border-border overflow-hidden">
              <Image
                src="/images/portfoliopic.jpg"
                alt="Jon Russo"
                width={256}
                height={256}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-6">
            <p className="text-foreground text-sm leading-relaxed">
              <DeclassifyReveal delay={300} spread={300} glitchDuration={250}>
                <span>Jon </span>
                <span>Russo </span>
                <span>is </span>
                <span>digital </span>
                <span>artist </span>
                <span>based </span>
                <span>in </span>
                <span>Arizona </span>
                <span>whose </span>
                <span>work </span>
                <span>bridges </span>
                <span>the </span>
                <span>worlds </span>
                <span>of </span>
                <span>3D </span>
                <span>design </span>
                <span>and </span>
                <span>mechanical </span>
                <span>engineering. </span>
                <span>With </span>
                <span>a </span>
                <span>deep </span>
                <span>fascination </span>
                <span>for </span>
                <span>machinery, </span>
                <span>Jon </span>
                <span>creates </span>
                <span>highly </span>
                <span>detailed </span>
                <span>renders </span>
                <span>and </span>
                <span>mixed </span>
                <span>media </span>
                <span>pieces </span>
                <span>that </span>
                <span>challenge </span>
                <span>viewers&#39; </span>
                <span>perceptions </span>
                <span>of </span>
                <span>reality.</span>
              </DeclassifyReveal>
            </p>
            <p className="text-muted text-sm leading-relaxed">
              <DeclassifyReveal delay={600} spread={300} glitchDuration={250}>
                <span>Drawing </span>
                <span>on </span>
                <span>his </span>
                <span>background </span>
                <span>and </span>
                <span>passion </span>
                <span>for </span>
                <span>technical </span>
                <span>precision, </span>
                <span>Russo </span>
                <span>incorporates </span>
                <span>authentic </span>
                <span>engineering </span>
                <span>principles </span>
                <span>into </span>
                <span>every </span>
                <span>artwork. </span>
                <span>Currently </span>
                <span>pursuing </span>
                <span>an </span>
                <span>Art </span>
                <span>degree </span>
                <span>at </span>
                <span>Chandler </span>
                <span>Gilbert </span>
                <span>Community </span>
                <span>College.</span>
              </DeclassifyReveal>
            </p>
          </div>
        </div>

        {/* Tools */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-foreground" />
            <h2 className="text-xs font-bold text-foreground uppercase tracking-[0.15em]">
              Software &amp; Tools
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 border border-border text-xs font-mono text-muted uppercase tracking-wider hover:border-foreground/30 hover:text-foreground transition-colors duration-150"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
