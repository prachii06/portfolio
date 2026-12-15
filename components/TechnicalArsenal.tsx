"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SectionLabel } from "./ui/SectionLabel";

export function TechnicalArsenal() {
  return (
    <section
      id="technologies"
      className="border-t border-[#1F1F1F] bg-[#050505] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel label="03 / TECHNOLOGIES" />
        <h2 className="text-3xl font-light tracking-tight text-[#F5F5F5] sm:text-4xl">
          My Engineering Toolkit.
        </h2>

        <div className="mt-12 divide-y divide-[#1F1F1F] border border-[#1F1F1F] bg-[#080808]">
          {SKILL_CATEGORIES.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="flex items-center gap-4 sm:col-span-4">
                <span className="font-mono text-xs text-[#666666]">
                  0{idx + 1}
                </span>
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#F5F5F5]">
                  {group.category}
                </h3>
              </div>
              <div className="text-sm leading-relaxed text-[#A0A0A0] sm:col-span-8">
                {group.items.join(" · ")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
