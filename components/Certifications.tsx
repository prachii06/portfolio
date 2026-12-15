"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { SectionLabel } from "./ui/SectionLabel";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-t border-[#1F1F1F] bg-[#050505] px-6 py-14 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel label="05 / CERTIFICATIONS" />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-8 divide-y divide-[#1F1F1F] border-t border-b border-[#1F1F1F]"
        >
          {PROFILE.certifications.map((cert, idx) => (
            <div
              key={cert}
              className="flex items-center justify-between gap-6 py-5"
            >
              <span className="text-sm text-[#F5F5F5]">{cert}</span>
              <span className="font-mono text-xs text-[#666666]">
                0{idx + 1}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

