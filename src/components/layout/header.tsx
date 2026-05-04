"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "./nav-link";
import { LogoBarcode } from "./logo-barcode";

const navLinks = [
  { href: "/", label: "Home", index: "01" },
  { href: "/gallery", label: "Gallery", index: "02" },
  { href: "/about", label: "About", index: "03" },
  { href: "/contact", label: "Contact", index: "04" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      {/* Desktop */}
      <div className="hidden sm:flex items-center justify-center gap-10 h-14 px-8">
        <LogoBarcode />
        <div className="w-px h-5 bg-foreground/15" />
        <nav className="flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              index={link.index}
            />
          ))}
        </nav>
      </div>

      {/* Mobile */}
      <div className="sm:hidden">
        <div className="px-4 flex items-center justify-between h-14">
          <Link
            href="/"
            className="font-heading text-lg font-bold text-foreground tracking-[0.15em] uppercase"
          >
            RUSSO
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-muted hover:text-foreground transition-colors duration-150"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="border-t border-border px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-bold text-muted uppercase tracking-[0.15em] hover:text-foreground transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
