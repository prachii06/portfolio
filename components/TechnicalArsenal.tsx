"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SectionLabel } from "./ui/SectionLabel";

export function TechnicalArsenal() {
  return (
    <section
      id="technologies"
      className="border-t border-[#1f1f1f] bg-[#050505] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <SectionLabel label="04 / TECHNOLOGIES" />
          <h2 className="text-3xl font-light tracking-tight text-[#F5F5F5] sm:text-4xl">
            Tools behind the systems.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px bg-[#1f1f1f] md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="bg-[#050505] p-6 sm:p-8"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
                {group.category}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-[#242424] px-3 py-1.5 text-xs text-[#A0A0A0] transition-colors duration-200 hover:border-[#F5F5F5] hover:text-[#F5F5F5]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

