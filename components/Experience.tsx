"use client";

import { motion } from "framer-motion";
import { EXPERIENCES } from "@/data/experience";
import { SectionLabel } from "./ui/SectionLabel";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[#1F1F1F] bg-[#050505] px-6 py-14 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel label="02 / EXPERIENCE" />
        <h2 className="text-3xl font-light tracking-tight text-[#F5F5F5] sm:text-4xl">
          Where I&apos;ve Worked.
        </h2>

        <div className="mt-12 divide-y divide-[#1F1F1F] border-t border-b border-[#1F1F1F]">
          {EXPERIENCES.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group -mx-4 grid grid-cols-1 gap-4 px-4 py-8 transition-colors duration-300 hover:bg-[#080808] lg:-mx-6 lg:grid-cols-12 lg:gap-8 lg:px-6"
            >
              <div className="lg:col-span-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A0A0A0]">
                  {item.period}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h3 className="text-lg font-normal text-[#F5F5F5]">
                  {item.organization}
                </h3>
                <p className="mt-1 text-sm text-[#888888]">{item.role}</p>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#A0A0A0]">
                  {item.contributions.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#666666]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
