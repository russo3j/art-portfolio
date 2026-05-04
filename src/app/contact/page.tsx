import type { Metadata } from "next";
import { Mail, Instagram, MapPin } from "lucide-react";
import { FlashText } from "@/components/home/flash-text";
import { PageBarcode } from "@/components/ui/page-barcode";
import { DeclassifyReveal } from "@/components/home/declassify-reveal";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-px bg-foreground" />
          <FlashText className="text-xs font-mono text-muted uppercase tracking-[0.3em]">
            Connect
          </FlashText>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-1">
          <FlashText>Contact</FlashText>
        </h1>
        <PageBarcode code="04-CONNECT-CTX" />
        <p className="text-muted text-sm mb-16 max-w-lg">
          <DeclassifyReveal delay={300} spread={300} glitchDuration={250}>
            <span>Interested </span>
            <span>in </span>
            <span>a </span>
            <span>commission, </span>
            <span>collaboration, </span>
            <span>or </span>
            <span>licensing? </span>
            <span>Send </span>
            <span>a </span>
            <span>message.</span>
          </DeclassifyReveal>
        </p>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <Mail className="w-4 h-4 text-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-bold text-foreground uppercase tracking-[0.1em]">
                  Email
                </p>
                <a
                  href="mailto:hello@example.com"
                  className="text-sm text-muted font-mono hover:text-foreground transition-colors duration-150"
                >
                  hello@example.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Instagram className="w-4 h-4 text-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-bold text-foreground uppercase tracking-[0.1em]">
                  Instagram
                </p>
                <p className="text-sm text-muted font-mono">@russo.art</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="w-4 h-4 text-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-bold text-foreground uppercase tracking-[0.1em]">
                  Location
                </p>
                <p className="text-sm text-muted font-mono">Remote / Worldwide</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted uppercase tracking-[0.1em]">
                Response time: typically within 48 hours
              </p>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-mono text-muted uppercase tracking-[0.15em] mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 bg-surface border border-border text-sm text-foreground font-mono focus:outline-none focus:border-foreground transition-colors duration-150"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono text-muted uppercase tracking-[0.15em] mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 bg-surface border border-border text-sm text-foreground font-mono focus:outline-none focus:border-foreground transition-colors duration-150"
              />
            </div>
            <div>
              <label
                htmlFor="subject"
                className="block text-xs font-mono text-muted uppercase tracking-[0.15em] mb-2"
              >
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                className="w-full px-4 py-3 bg-surface border border-border text-sm text-foreground font-mono focus:outline-none focus:border-foreground transition-colors duration-150 appearance-none"
              >
                <option value="">Select...</option>
                <option value="commission">Commission</option>
                <option value="collaboration">Collaboration</option>
                <option value="licensing">Licensing</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-xs font-mono text-muted uppercase tracking-[0.15em] mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full px-4 py-3 bg-surface border border-border text-sm text-foreground font-mono focus:outline-none focus:border-foreground transition-colors duration-150 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3.5 border border-foreground text-foreground text-xs font-bold uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-colors duration-150"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
