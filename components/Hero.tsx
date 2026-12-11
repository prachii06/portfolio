"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

const GridScene = dynamic(() => import("./background/GridScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#050505]" />,
});

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050505] px-6 pb-12 pt-28 md:px-12 md:pb-16 md:pt-36"
    >
      <GridScene />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5F5F5]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#A0A0A0]">
            {PROFILE.location}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl text-4xl font-light tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-7xl lg:leading-[1.06]"
        >
          {PROFILE.role}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-5 max-w-2xl text-lg font-light tracking-tight text-[#A0A0A0] sm:text-xl"
        >
          {PROFILE.headline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48 }}
          className="mt-6 max-w-xl text-sm leading-relaxed text-[#888888] sm:text-base"
        >
          {PROFILE.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-4 rounded-full border border-[#303030] bg-[#050505]/70 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F5F5F5] transition-all duration-300 hover:border-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#050505]"
          >
            <span>Explore My Work</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#303030] transition-colors duration-300 group-hover:border-[#050505]">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-[#1f1f1f] pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#666666]"
      >
        <span>SYSTEMS / DISTRIBUTED / CLOUD</span>
        <span className="hidden sm:inline">SCROLL TO EXPLORE</span>
      </motion.div>
    </section>
  );
}

