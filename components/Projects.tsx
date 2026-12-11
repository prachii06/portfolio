"use client";

import { PROJECTS } from "@/data/projects";
import { SectionLabel } from "./ui/SectionLabel";
import { ProjectShowcase } from "./ui/ProjectShowcase";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-[#1f1f1f] bg-[#050505] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel label="03 / SELECTED WORK" />
            <h2 className="text-3xl font-light tracking-tight text-[#F5F5F5] sm:text-4xl">
              Things I&apos;ve engineered.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#888888]">
            Distributed pipelines, longitudinal health systems, multi-agent
            workflows, and automated cloud infrastructure.
          </p>
        </div>

        <div>
          {PROJECTS.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

