export interface SkillCategory {
  category: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "LANGUAGES",
    items: ["Go", "Rust", "C++", "Python", "SQL", "TypeScript", "JavaScript", "C#"],
  },
  {
    category: "BACKEND & SYSTEMS",
    items: [
      "Microservices",
      "Event-Driven Architecture",
      "Concurrency",
      "REST APIs",
      "WebSockets",
      "Kafka",
      "NATS JetStream",
      "Redis",
      "Gin",
      ".NET",
      "LangGraph",
      "MCP SDK",
    ],
  },
  {
    category: "CLOUD & DEVOPS",
    items: [
      "AWS",
      "GCP",
      "Cloudflare R2",
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "GitHub Actions",
      "CI/CD",
      "Linux",
    ],
  },
  {
    category: "DATABASES & OBSERVABILITY",
    items: [
      "PostgreSQL",
      "pgvector",
      "Supabase",
      "MySQL",
      "MongoDB",
      "Prometheus",
      "Grafana",
      "Langfuse",
    ],
  },
  {
    category: "FRONTEND & TOOLS",
    items: ["React", "Next.js", "Git", "GitHub", "Postman"],
  },
];

