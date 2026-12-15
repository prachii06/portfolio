"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

const GridScene = dynamic(() => import("./background/GridScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#050505]" />,
});

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050505] px-6 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36"
    >
      <GridScene />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A0A0A0]">
            {PROFILE.location}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl text-4xl font-light tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-7xl lg:leading-[1.06]"
        >
          Engineering systems.
          <span className="mt-1 block font-serif font-normal italic text-[#A0A0A0]">
            Building what scales.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base"
        >
          {PROFILE.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 border border-[#F5F5F5] bg-[#F5F5F5] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#050505] transition-colors hover:bg-transparent hover:text-[#F5F5F5]"
          >
            <span>View Selected Work</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <Link
            href={PROFILE.links.resume}
            className="inline-flex items-center gap-1.5 border border-[#303030] bg-[#050505]/70 px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#F5F5F5]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#1F1F1F] pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#666666]">
        <span>{PROFILE.role}</span>
        <span>BACKEND SYSTEMS • AI SYSTEMS • DEVOPS</span>
        <span>2026</span>
      </div>
    </section>
  );
}
