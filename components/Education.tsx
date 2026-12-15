"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { SectionLabel } from "./ui/SectionLabel";

export function Education() {
  return (
    <section
      id="education"
      className="border-t border-[#1F1F1F] bg-[#050505] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel label="04 / EDUCATION" />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-8 flex flex-col justify-between gap-4 border-t border-[#1F1F1F] pt-8 sm:flex-row sm:items-baseline"
        >
          <div>
            <h3 className="text-lg font-normal text-[#F5F5F5]">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-1 text-sm text-[#888888]">
              {PROFILE.education.institution}
            </p>
          </div>

          <div className="sm:text-right">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A0A0A0]">
              {PROFILE.education.period} · GPA {PROFILE.education.gpa}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
