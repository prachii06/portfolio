export interface SkillCategory {
  category: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "LANGUAGES",
    items: ["Go", "C++", "Python", "SQL", "TypeScript", "JavaScript", "C#"],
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
      "Redis",
      "Gin",
      ".NET",
    ],
  },
  {
    category: "CLOUD & DEVOPS",
    items: [
      "AWS",
      "GCP",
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
      "Supabase",
      "MySQL",
      "MongoDB",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    category: "FRONTEND & TOOLS",
    items: ["React", "Next.js", "Git", "GitHub", "Postman"],
  },
];

