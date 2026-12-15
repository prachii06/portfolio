"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled || menuOpen
          ? "border-b border-[#1F1F1F] bg-[#050505]/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10 md:py-5"
      >
        <a
          href="#hero"
          onClick={() => setMenuOpen(false)}
          className="font-mono text-xs tracking-[0.2em] text-[#F5F5F5] transition-colors hover:text-[#A0A0A0]"
        >
          {PROFILE.handle}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 sm:flex">
          <a
            href="#projects"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
          >
            Work
          </a>
          <a
            href="#experience"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
          >
            Experience
          </a>
          <a
            href="#technologies"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
          >
            Stack
          </a>
          <a
            href="#contact"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:text-[#A0A0A0]"
          >
            Contact
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center p-1 text-[#F5F5F5] sm:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="border-t border-[#1F1F1F] bg-[#050505] px-6 py-4 sm:hidden">
          <div className="flex flex-col gap-4">
            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
            >
              Work
            </a>
            <a
              href="#experience"
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
            >
              Experience
            </a>
            <a
              href="#technologies"
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
            >
              Stack
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F5] transition-colors hover:text-[#A0A0A0]"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
