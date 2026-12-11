"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { ExperienceItem } from "@/data/experience";

interface TimelineItemProps {
  item: ExperienceItem;
  index: number;
}

export function TimelineItem({ item, index }: TimelineItemProps) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative border-l border-[#303030] pl-6 sm:pl-10 pb-12 last:pb-0"
    >
      {/* Timeline node */}
      <span
        className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#A0A0A0] bg-[#050505]"
        aria-hidden="true"
      />

      <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
            {item.period}
          </span>
          <h3 className="mt-1.5 text-xl font-normal tracking-tight text-[#F5F5F5] sm:text-2xl">
            {item.role}
          </h3>
          <p className="mt-1 text-sm text-[#A0A0A0]">{item.organization}</p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-2 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5] md:mt-0"
        >
          <span>{expanded ? "Hide details" : "View details"}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <ul className="mt-5 space-y-2.5 border-t border-[#1f1f1f] pt-5 text-sm leading-relaxed text-[#A0A0A0]">
              {item.contributions.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#666666]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-[#242424] px-2.5 py-1 font-mono text-[11px] text-[#888888]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

