"use client";

import { EXPERIENCES } from "@/data/experience";
import { SectionLabel } from "./ui/SectionLabel";
import { TimelineItem } from "./ui/TimelineItem";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[#1f1f1f] bg-[#050505] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionLabel label="02 / EXPERIENCE" />
            <h2 className="text-3xl font-light tracking-tight text-[#F5F5F5] sm:text-4xl">
              Where I&apos;ve worked.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#888888]">
              Hands-on engineering across enterprise access control, container
              workflows, and cloud infrastructure.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="mt-2">
              {EXPERIENCES.map((item, index) => (
                <TimelineItem key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

