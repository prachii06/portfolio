"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionLabel } from "./ui/SectionLabel";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[#1F1F1F] bg-[#050505] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel label="06 / CONTACT" />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-6"
        >
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.links.email}
              className="inline-flex items-center gap-2.5 border border-[#F5F5F5] bg-[#F5F5F5] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#050505] transition-colors hover:bg-transparent hover:text-[#F5F5F5]"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>

            <Link
              href={PROFILE.links.resume}
              className="inline-flex items-center gap-1.5 border border-[#303030] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#F5F5F5]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-6 border-t border-[#1F1F1F] pt-6">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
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
