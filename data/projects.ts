export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  status?: "IN DEVELOPMENT";
  description: string;
  technologies: string[];
  highlights: string[];
  highlightsLabel: string;
  architectureSummary: string;
  githubUrl: string;
  liveDemoUrl?: string;
  visualType: "ledgerx" | "cikitsa" | "kalaa" | "stackit";
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "looma",
    number: "01",
    shortTitle: "Looma",
    title: "Looma — Distributed Multimodal Agentic Pipeline for Automated Visual Branding",
    status: "IN DEVELOPMENT",
    description:
      "A mobile-first, offline-first PWA designed to help independent service professionals transform ordinary work photographs into branded social content and shareable digital portfolios.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Go",
      "Rust",
      "Python",
      "LangGraph",
      "MCP SDK",
      "NATS JetStream",
      "PostgreSQL",
      "pgvector",
      "Cloudflare R2",
    ],
    highlightsLabel: "Planned Architecture & Capabilities",
    highlights: [
      "Guided camera with before/after overlays.",
      "Offline-first photo capture and background synchronization.",
      "Automated image processing and branding.",
      "Multi-agent content generation.",
      "Human-in-the-loop publishing approval.",
      "Public portfolio generation.",
    ],
    architectureSummary:
      "Next.js PWA (IndexedDB + Service Worker) -> Go API Gateway -> Cloudflare R2 + NATS JetStream -> Rust media worker & Python LangGraph/MCP agents -> PostgreSQL + pgvector.",
    // Replace with your actual repository and website URLs
    githubUrl: "https://github.com/prachii06/looma",
    liveDemoUrl: "https://looma.prachi.dev",
    visualType: "kalaa",
  },
  {
    id: "cikitsa",
    number: "02",
    shortTitle: "Cikitsā",
    title: "Cikitsā — Patient-Centric Longitudinal Health Record System",
    status: "IN DEVELOPMENT",
    description:
      "A healthcare platform focused on longitudinal patient records, secure clinical workflows, and multilingual voice-agent capabilities.",
    technologies: [
      "Go",
      "Gin",
      "PostgreSQL",
      "Supabase",
      "Redis",
      "Python",
      "WebSockets",
    ],
    highlightsLabel: "Verified Work",
    highlights: [
      "Designed relational database structures across Doctor, Clinic, Patient, and Lab modules.",
      "Implemented authentication and RBAC using JWT, bcrypt, and OTP verification.",
      "Developed clinic onboarding with draft persistence and Redis caching.",
      "Architecting a multilingual STT–LLM–TTS voice-agent pipeline.",
    ],
    architectureSummary:
      "Go/Gin API & RBAC gateway -> PostgreSQL/Supabase FHIR-aligned schema + Redis draft cache -> Cascaded Python STT–LLM–TTS voice pipeline over WebSockets.",
    // Replace with your actual repository and website URLs
    githubUrl: "https://github.com/harshilpatel05/cikitsa",
    liveDemoUrl: "https://cikitsa.in",
    visualType: "cikitsa",
  },
  {
    id: "ledgerx",
    number: "03",
    shortTitle: "LedgerX",
    title: "LedgerX — Real-Time Transaction Reconciliation Engine",
    description:
      "An event-driven transaction reconciliation system designed to identify missing, delayed, duplicate, and inconsistent financial events across payment services.",
    technologies: [
      "Go",
      "Kafka",
      "Redis",
      "PostgreSQL",
      "Next.js",
      "WebSockets",
      "Prometheus",
      "Grafana",
    ],
    highlightsLabel: "Verified Achievements",
    highlights: [
      "Event processing benchmarked at approximately 1,000+ financial events/sec using k6.",
      "Implemented at-least-once processing semantics.",
      "Built an in-memory deduplication and sliding-window anomaly engine using Redis.",
      "Implemented real-time monitoring of reconciliation drift and pipeline throughput.",
    ],
    architectureSummary:
      "Kafka topic ingestion -> Go reconciliation workers -> Redis sliding-window deduplication -> PostgreSQL persistence -> WebSocket live telemetry & Prometheus/Grafana observability.",
    // Replace with your actual repository URL
    githubUrl: "https://github.com/prachii06/LedgerX",
    visualType: "ledgerx",
  },
  {
    id: "stackit",
    number: "04",
    shortTitle: "StackIT",
    title: "StackIT — Cloud-Native Automated Deployment",
    description:
      "A cloud-native deployment architecture for a full-stack application.",
    technologies: ["AWS", "Terraform", "Ansible", "Docker", "GitHub Actions"],
    highlightsLabel: "Contributions",
    highlights: [
      "Provisioned AWS infrastructure using Infrastructure as Code.",
      "Automated EC2 configuration using Ansible.",
      "Implemented CI/CD workflows using GitHub Actions.",
    ],
    architectureSummary:
      "GitHub Actions CI/CD -> Docker image build & ECR push -> Terraform AWS VPC/RDS/ECR/S3 provisioning -> Ansible EC2 configuration & deployment.",
    // Replace with your actual repository URL
    githubUrl: "https://github.com/prachii06/StackIT",
    visualType: "stackit",
  },
];
