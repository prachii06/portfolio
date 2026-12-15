"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectShowcaseProps {
  project: ProjectItem;
  index: number;
}

export function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group -mx-4 px-4 py-12 transition-colors duration-300 hover:bg-[#080808] md:-mx-6 md:px-6 md:py-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Number, Title, Status, Tech, Link */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-[#666666]">
              PROJECT {project.number}
            </span>
            {project.status && (
              <span className="border border-[#303030] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F5F5]">
                {project.status}
              </span>
            )}
          </div>

          <h3 className="mt-3 text-2xl font-light tracking-tight text-[#F5F5F5] sm:text-3xl">
            {project.title}
          </h3>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-[#242424] px-2.5 py-1 font-mono text-[11px] text-[#A0A0A0] transition-colors duration-200 group-hover:border-[#353535] group-hover:text-[#D4D4D4]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-6">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-[#F5F5F5] transition-colors hover:text-[#A0A0A0]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-[#F5F5F5] transition-colors hover:text-[#A0A0A0]"
              >
                <span>Website</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Right column: Description + Verified CV/Spec Highlights */}
        <div className="lg:col-span-7">
          <p className="text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            {project.description}
          </p>

          <div className="mt-6 border-t border-[#1F1F1F] pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#666666]">
              {project.highlightsLabel}
            </p>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A0A0A0]">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#666666]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
