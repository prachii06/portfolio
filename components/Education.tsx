"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { SectionLabel } from "./ui/SectionLabel";

export function Education() {
  return (
    <section
      id="education"
      className="border-t border-[#1f1f1f] bg-[#050505] px-6 py-24 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionLabel label="05 / EDUCATION" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 gap-10 lg:col-span-8 md:grid-cols-2"
          >
            <div className="border-t border-[#303030] pt-6">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
                {PROFILE.education.period}
              </span>
              <h3 className="mt-2 text-lg font-normal text-[#F5F5F5]">
                {PROFILE.education.institution}
              </h3>
              <p className="mt-1.5 text-sm text-[#A0A0A0]">
                {PROFILE.education.degree}
              </p>
              <p className="mt-4 font-mono text-xs text-[#888888]">
                GPA: {PROFILE.education.gpa}
              </p>
            </div>

            <div className="border-t border-[#303030] pt-6">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
                CERTIFICATIONS
              </span>
              <ul className="mt-3 space-y-3 text-sm text-[#A0A0A0]">
                {PROFILE.certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#666666]" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

