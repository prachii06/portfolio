"use client";

import { PROJECTS } from "@/data/projects";
import { SectionLabel } from "./ui/SectionLabel";
import { ProjectShowcase } from "./ui/ProjectShowcase";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-[#1F1F1F] bg-[#050505] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel label="01 / SELECTED WORK" />
            <h2 className="text-3xl font-light tracking-tight text-[#F5F5F5] sm:text-4xl">
              Selected Engineering Work.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#888888]">
            Distributed pipelines, longitudinal health systems, multi-agent
            workflows, and automated cloud infrastructure.
          </p>
        </div>

        <div className="divide-y divide-[#1F1F1F] border-t border-b border-[#1F1F1F]">
          {PROJECTS.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
