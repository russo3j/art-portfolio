import { Mail, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-heading text-lg font-bold text-foreground tracking-[0.15em] uppercase">
              RUSSO
            </p>
            <p className="text-xs text-muted uppercase tracking-[0.2em] mt-2 font-mono">
              Digital Art / Sci-Fi / Technical
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="mailto:hello@example.com"
              className="text-muted hover:text-foreground transition-colors duration-150"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-muted hover:text-foreground transition-colors duration-150"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted font-mono">
            &copy; {new Date().getFullYear()} RUSSO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
