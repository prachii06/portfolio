import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#E5E7EB] text-[#111827] overflow-y-auto">
      {/* Top viewer bar */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#D1D5DB] bg-[#F3F4F6]/95 px-6 py-3 backdrop-blur-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#374151] transition-colors hover:text-[#111827]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
        <span className="font-mono text-xs text-[#6B7280]">
          Prachi_Gohil_Resume.pdf
        </span>
      </div>

      {/* PDF Paper Sheet */}
      <div className="mx-auto my-8 max-w-[820px] bg-white px-8 py-10 shadow-md sm:px-14 sm:py-12 font-serif">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-2xl font-bold tracking-wide text-[#111827] uppercase">
            PRACHI GOHIL
          </h1>
          <p className="mt-1.5 text-xs text-[#374151]">
            Vadodara, Gujarat | +91 7990718452 | prachiigohil06@gmail.com |
            LinkedIn | GitHub
          </p>
        </header>

        {/* Professional Summary */}
        <section className="mt-6">
          <h2 className="border-b border-[#111827] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#111827]">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-[#1F2937]">
            Backend and systems-focused engineer with hands-on experience
            building low-latency distributed systems, real-time event streaming
            pipelines, and cloud-native infrastructure using Go, Kafka,
            PostgreSQL, and Docker. Proven ability to design scalable
            microservices and streaming architectures.
          </p>
        </section>

        {/* Experience */}
        <section className="mt-5">
          <h2 className="border-b border-[#111827] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#111827]">
            EXPERIENCE
          </h2>

          <div className="mt-2.5 space-y-3.5 text-[13px]">
            <div>
              <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
                <p className="font-bold text-[#111827]">
                  Software Engineering Intern{" "}
                  <span className="font-normal">
                    | L&amp;T Energy – Carbonlite Solutions
                  </span>
                </p>
                <span className="text-xs italic text-[#374151]">
                  May 2026 – June 2026
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[#1F2937]">
                <li>
                  Engineered full-stack features for an enterprise Access
                  Control Registry using <strong>.NET/C#</strong> and{" "}
                  <strong>React</strong>, streamlining user permission
                  provisioning across internal operational services.
                </li>
                <li>
                  Integrated <strong>Azure Active Directory (AAD)</strong>{" "}
                  OAuth2/OIDC workflows to automate role-based authentication
                  and enforce granular directory permissions for sensitive
                  operations.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
                <p className="font-bold text-[#111827]">
                  DevOps Intern{" "}
                  <span className="font-normal">| RigvedIT</span>
                </p>
                <span className="text-xs italic text-[#374151]">
                  Dec 2025 – Feb 2026
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[#1F2937]">
                <li>
                  Authored reproducible <strong>Docker</strong> containerization
                  configurations and standardized multi-stage build workflows to
                  streamline developer onboarding.
                </li>
                <li>
                  Evaluated legacy on-premises services and drafted modular{" "}
                  <strong>AWS</strong> cloud-native migration blueprints
                  utilizing <strong>ECS</strong>, <strong>ECR</strong>, and
                  managed <strong>VPC</strong> topologies.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
                <p className="font-bold text-[#111827]">
                  Cloud Core Member{" "}
                  <span className="font-normal">| GDG CHARUSAT</span>
                </p>
                <span className="text-xs italic text-[#374151]">
                  Oct 2025 – Oct 2026
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[#1F2937]">
                <li>
                  Led technical workshops on Cloud Computing and{" "}
                  <strong>Google Cloud Platform (GCP)</strong>, mentoring{" "}
                  <strong>200+</strong> students on containerization and cloud
                  fundamentals.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="mt-5">
          <h2 className="border-b border-[#111827] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#111827]">
            PROJECTS
          </h2>

          <div className="mt-2.5 space-y-3.5 text-[13px]">
            <div>
              <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
                <p className="font-bold text-[#111827]">
                  Cikitsā{" "}
                  <span className="font-normal">
                    — Patient-Centric Longitudinal Health Record System
                  </span>
                </p>
                <span className="text-xs italic text-[#374151]">
                  July 2026 – present
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[#1F2937]">
                <li>
                  Architecting a multilingual voice agent using a cascaded
                  STT-LLM-TTS pipeline over <strong>WebSockets</strong>,
                  orchestrating real-time appointment and medication reminders
                  across code-mixed Gujarati, Hindi, and English.
                </li>
                <li>
                  Designed a relational database schema in{" "}
                  <strong>PostgreSQL/Supabase</strong> across Doctor (Vaidya),
                  Clinic (Aarogya), Patient, and Lab modules, standardizing
                  records for <strong>FHIR</strong> compliance.
                </li>
                <li>
                  Engineered an end-to-end authentication and{" "}
                  <strong>RBAC</strong> pipeline in <strong>Go/Gin</strong>{" "}
                  utilizing stateless JWTs, bcrypt hashing, and OTP verification
                  to secure protected clinical workflows.
                </li>
                <li>
                  Developed the Aarogya clinic platform with multi-step
                  onboarding, draft persistence in PostgreSQL, and{" "}
                  <strong>Redis</strong> caching, ensuring zero orphaned state
                  during registration failures.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
                <p className="font-bold text-[#111827]">
                  LedgerX{" "}
                  <span className="font-normal">
                    — Real-Time Transaction Reconciliation Engine
                  </span>
                </p>
                <span className="text-xs italic text-[#374151]">
                  June 2026 – Sept 2026
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[#1F2937]">
                <li>
                  Architected an event-driven reconciliation pipeline in{" "}
                  <strong>Go</strong> benchmarked at{" "}
                  <strong>~1,000+ financial events/sec</strong> with{" "}
                  <strong>k6</strong> across <strong>Kafka</strong> topics into{" "}
                  <strong>PostgreSQL</strong>, ensuring strictly at-least-once
                  processing semantics.
                </li>
                <li>
                  Implemented an in-memory deduplication and sliding-window
                  anomaly engine in <strong>Redis</strong>, cutting redundant
                  state lookups and detecting missing, delayed, or inconsistent
                  events with <strong>sub-15ms latency</strong>.
                </li>
                <li>
                  Engineered low-latency <strong>WebSockets</strong> and a{" "}
                  <strong>Next.js</strong> operations interface backed by{" "}
                  <strong>Prometheus</strong> and <strong>Grafana</strong>{" "}
                  observability to visualize reconciliation drift, system
                  health, and pipeline throughput in real time.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
                <p className="font-bold text-[#111827]">
                  StackIT{" "}
                  <span className="font-normal">
                    — Cloud-Native Automated Deployment
                  </span>
                </p>
                <span className="text-xs italic text-[#374151]">
                  Sept 2025 – Dec 2025
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[#1F2937]">
                <li>
                  Designed a cloud-native deployment architecture for a
                  full-stack application using{" "}
                  <strong>Infrastructure as Code</strong>, provisioning AWS VPC,
                  RDS, ECR, and S3 resources with <strong>Terraform</strong>.
                </li>
                <li>
                  Automated EC2 configuration with <strong>Ansible</strong> and
                  built <strong>GitHub Actions</strong> CI/CD pipelines for
                  repeatable build, test, and container deployment workflows.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-5">
          <h2 className="border-b border-[#111827] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#111827]">
            TECHNICAL SKILLS
          </h2>
          <div className="mt-2 space-y-1 text-[13px] text-[#1F2937]">
            <p>
              <strong>Languages:</strong> Go, C++, Python, SQL, TypeScript,
              JavaScript, C#
            </p>
            <p>
              <strong>Backend &amp; Systems:</strong> Microservices,
              Event-Driven Architecture, Concurrency, RESTful APIs, WebSockets,
              Kafka, Redis, Gin, .NET
            </p>
            <p>
              <strong>Cloud &amp; DevOps:</strong> AWS, GCP, Docker, Docker
              Compose, Kubernetes, Terraform, Ansible, GitHub Actions, CI/CD,
              Linux
            </p>
            <p>
              <strong>Databases &amp; Observability:</strong> PostgreSQL,
              Supabase, MySQL, MongoDB, Prometheus, Grafana
            </p>
            <p>
              <strong>Frontend &amp; Tools:</strong> React.js, Next.js, Git,
              GitHub, Postman
            </p>
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="mt-5">
          <h2 className="border-b border-[#111827] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#111827]">
            EDUCATION &amp; CERTIFICATIONS
          </h2>
          <div className="mt-2 text-[13px] text-[#1F2937]">
            <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
              <p className="font-bold text-[#111827]">
                Charotar University of Science &amp; Technology (CHARUSAT)
              </p>
              <span className="text-xs italic text-[#374151]">
                2024 – 2028 | GPA - 7.63
              </span>
            </div>
            <p>B.Tech in Computer Science &amp; Engineering (NEP)</p>
            <p className="mt-2">
              <strong>Certifications:</strong> AWS CloudQuest: Cloud
              Practitioner | Coursera: Kubernetes Basics for DevOps | IBM:
              Introduction to Systems Architecture
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
