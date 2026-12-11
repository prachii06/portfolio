"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

const SECTIONS = [
  { id: "hero", label: "01" },
  { id: "experience", label: "02" },
  { id: "projects", label: "03" },
  { id: "technologies", label: "04" },
  { id: "education", label: "05" },
  { id: "contact", label: "06" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#1f1f1f] bg-[#050505]/85 backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12"
      >
        <a
          href="#hero"
          className="font-mono text-xs tracking-[0.22em] text-[#F5F5F5] transition-colors hover:text-[#A0A0A0]"
        >
          {PROFILE.handle}
        </a>

        {/* Subtle active section indicator on desktop */}
        <div className="hidden items-center gap-4 lg:flex" aria-hidden="true">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`font-mono text-[11px] transition-colors ${
                activeSection === s.id
                  ? "text-[#F5F5F5]"
                  : "text-[#555555] hover:text-[#A0A0A0]"
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5 sm:gap-7">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-1 text-xs tracking-wide text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#F5F5F5] transition-all duration-300 group-hover:w-full" />
          </a>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-1 text-xs tracking-wide text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#F5F5F5] transition-all duration-300 group-hover:w-full" />
          </a>

          <a
            href="#contact"
            className="group relative inline-flex items-center gap-1 text-xs tracking-wide text-[#F5F5F5] transition-colors hover:text-[#A0A0A0]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#F5F5F5] transition-all duration-300 group-hover:w-full" />
          </a>
        </div>
      </nav>
    </motion.header>
  );
}

