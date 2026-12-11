"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectShowcaseProps {
  project: ProjectItem;
  index: number;
}

function ProjectVisual({ type }: { type: ProjectItem["visualType"] }) {
  if (type === "ledgerx") {
    return (
      <div className="relative flex h-64 flex-col justify-between border border-[#242424] bg-[#080808] p-5 font-mono text-[11px] text-[#A0A0A0]">
        <div className="flex items-center justify-between border-b border-[#1f1f1f] pb-3">
          <span className="text-[#F5F5F5]">RECONCILIATION_STREAM</span>
          <span className="text-[#666666]">~1,000+ EVENTS/SEC</span>
        </div>
        <div className="my-auto space-y-3">
          <div className="flex items-center justify-between text-[10px] text-[#666666]">
            <span>KAFKA_INGEST</span>
            <span>REDIS_DEDUP</span>
            <span>PG_COMMIT</span>
          </div>
          <div className="grid grid-cols-12 items-end gap-1.5 h-20 pt-2">
            {[42, 68, 55, 88, 74, 92, 63, 79, 95, 70, 84, 60].map((h, i) => (
              <div
                key={i}
                className="bg-[#242424] transition-colors duration-300 group-hover:bg-[#353535]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#1f1f1f] pt-3 text-[10px] text-[#666666]">
          <span>SEMANTICS: AT-LEAST-ONCE</span>
          <span>DRIFT_MONITOR: ACTIVE</span>
        </div>
      </div>
    );
  }

  if (type === "cikitsa") {
    return (
      <div className="relative flex h-64 flex-col justify-between border border-[#242424] bg-[#080808] p-5 font-mono text-[11px] text-[#A0A0A0]">
        <div className="flex items-center justify-between border-b border-[#1f1f1f] pb-3">
          <span className="text-[#F5F5F5]">CLINICAL_VOICE_PIPELINE</span>
          <span className="text-[#666666]">WS // MULTILINGUAL</span>
        </div>
        <div className="my-auto flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            {["STT", "LLM", "TTS"].map((stage, i) => (
              <div key={stage} className="flex flex-1 items-center gap-2">
                <div className="flex-1 border border-[#303030] py-2 text-center text-[#F5F5F5]">
                  {stage}
                </div>
                {i < 2 && <span className="text-[#555555]">→</span>}
              </div>
            ))}
          </div>
          <div className="flex h-10 items-center justify-center gap-1">
            {[20, 45, 75, 35, 90, 60, 40, 80, 50, 30, 65, 25].map((h, i) => (
              <span
                key={i}
                className="w-1 bg-[#353535]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#1f1f1f] pt-3 text-[10px] text-[#666666]">
          <span>MODULES: DOCTOR / CLINIC / PATIENT / LAB</span>
          <span>RBAC: JWT + OTP</span>
        </div>
      </div>
    );
  }

  if (type === "kalaa") {
    return (
      <div className="relative flex h-64 items-center justify-between gap-4 border border-[#303030] bg-[#080808] p-5 font-mono text-[11px] text-[#A0A0A0]">
        {/* Mobile PWA wireframe */}
        <div className="flex h-full w-32 shrink-0 flex-col justify-between border border-[#303030] bg-[#050505] p-3">
          <div className="flex items-center justify-between text-[9px] text-[#666666]">
            <span>PWA</span>
            <span>OFFLINE</span>
          </div>
          <div className="my-auto flex h-24 items-center justify-center border border-dashed border-[#303030] text-[9px] text-[#888888]">
            GHOST OVERLAY
          </div>
          <div className="h-1.5 w-full bg-[#242424]" />
        </div>

        {/* Agentic pipeline */}
        <div className="flex h-full flex-1 flex-col justify-between py-1">
          <div className="flex items-center justify-between border-b border-[#1f1f1f] pb-2">
            <span className="text-[#F5F5F5]">AGENT_ORCHESTRATION</span>
            <span className="border border-[#303030] px-1.5 py-0.5 text-[9px] text-[#F5F5F5]">
              IN DEV
            </span>
          </div>
          <div className="space-y-2 text-[10px]">
            <div className="flex items-center justify-between border border-[#1f1f1f] px-2.5 py-1.5">
              <span>NATS JetStream</span>
              <span className="text-[#666666]">QUEUE</span>
            </div>
            <div className="flex items-center justify-between border border-[#1f1f1f] px-2.5 py-1.5">
              <span>Rust Media Worker</span>
              <span className="text-[#666666]">VISION</span>
            </div>
            <div className="flex items-center justify-between border border-[#1f1f1f] px-2.5 py-1.5">
              <span>LangGraph + MCP</span>
              <span className="text-[#666666]">HITL</span>
            </div>
          </div>
          <div className="text-[10px] text-[#666666]">
            R2 STORAGE // PGVECTOR
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-64 flex-col justify-between border border-[#242424] bg-[#080808] p-5 font-mono text-[11px] text-[#A0A0A0]">
      <div className="flex items-center justify-between border-b border-[#1f1f1f] pb-3">
        <span className="text-[#F5F5F5]">INFRASTRUCTURE_AS_CODE</span>
        <span className="text-[#666666]">AWS // CI/CD</span>
      </div>
      <div className="my-auto grid grid-cols-3 gap-2 text-center text-[10px]">
        <div className="border border-[#242424] p-3">
          <div className="text-[#F5F5F5]">GITHUB</div>
          <div className="mt-1 text-[#666666]">ACTIONS</div>
        </div>
        <div className="border border-[#242424] p-3">
          <div className="text-[#F5F5F5]">TERRAFORM</div>
          <div className="mt-1 text-[#666666]">VPC / RDS</div>
        </div>
        <div className="border border-[#242424] p-3">
          <div className="text-[#F5F5F5]">ANSIBLE</div>
          <div className="mt-1 text-[#666666]">EC2 / DOCKER</div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#1f1f1f] pt-3 text-[10px] text-[#666666]">
        <span>PROVISIONING: AUTOMATED</span>
        <span>REGISTRY: ECR</span>
      </div>
    </div>
  );
}

export function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  const [showArch, setShowArch] = useState(false);
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="group border-t border-[#1f1f1f] py-16 md:py-20"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Content column */}
        <div
          className={`lg:col-span-7 ${
            isReversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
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

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            {project.description}
          </p>

          <div className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#666666]">
              {project.highlightsLabel}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#A0A0A0]">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#666666]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-[#242424] px-2.5 py-1 font-mono text-[11px] text-[#888888] transition-colors group-hover:border-[#303030]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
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
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setShowArch((prev) => !prev)}
              aria-expanded={showArch}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
            >
              <span>Architecture</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  showArch ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {showArch && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-5 border border-[#242424] bg-[#080808] p-4 font-mono text-xs leading-relaxed text-[#A0A0A0]">
                  {project.architectureSummary}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Visual preview column */}
        <div
          className={`lg:col-span-5 ${
            isReversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <ProjectVisual type={project.visualType} />
        </div>
      </div>
    </motion.article>
  );
}

