"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionLabel } from "./ui/SectionLabel";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[#1f1f1f] bg-[#050505] px-6 py-24 md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel label="06 / CONTACT" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-4 max-w-3xl"
        >
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.links.email}
              className="group inline-flex items-center gap-3 border border-[#F5F5F5] bg-[#F5F5F5] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#050505] transition-colors hover:bg-transparent hover:text-[#F5F5F5]"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>

            <a
              href={PROFILE.links.resume}
              className="group inline-flex items-center gap-2.5 border border-[#303030] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F5] transition-colors hover:border-[#F5F5F5]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-8 border-t border-[#1f1f1f] pt-8">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

