"use client";

import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#1F1F1F] bg-[#050505] px-6 py-8 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#666666]">
          PRACHI GOHIL — 2026
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
