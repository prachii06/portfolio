"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? "border-b border-[#1F1F1F] bg-[#050505]/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10"
      >
        <a
          href="#hero"
          className="font-mono text-xs tracking-[0.2em] text-[#F5F5F5] transition-colors hover:text-[#A0A0A0]"
        >
          {PROFILE.handle}
        </a>

        <div className="flex items-center gap-6 sm:gap-8">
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
            className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5] sm:inline"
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
      </nav>
    </header>
  );
}
