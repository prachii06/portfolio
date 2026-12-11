export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  contributions: string[];
  tags: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "lt-energy",
    role: "Software Engineering Intern",
    organization: "Larsen & Toubro (L&T Energy – CarbonLite Solutions)",
    period: "May 2026 – June 2026",
    contributions: [
      "Engineered full-stack features for an enterprise Access Control Registry using .NET/C# and React.",
      "Integrated Azure Active Directory OAuth2/OIDC workflows.",
      "Implemented role-based authentication and granular directory permissions.",
    ],
    tags: [".NET", "C#", "React", "Azure AD", "OAuth2/OIDC", "RBAC"],
  },
  {
    id: "rigvedit",
    role: "DevOps Intern",
    organization: "RigvedIT",
    period: "December 2025 – February 2026",
    contributions: [
      "Created reproducible Docker containerization configurations.",
      "Standardized multi-stage build workflows.",
      "Evaluated legacy on-premises services and drafted AWS cloud migration blueprints.",
    ],
    tags: ["Docker", "Multi-stage Builds", "AWS", "ECS", "ECR", "VPC"],
  },
  {
    id: "gdg-charusat",
    role: "Cloud Core Member",
    organization: "GDG CHARUSAT",
    period: "October 2025 – October 2026",
    contributions: [
      "Led technical workshops on Cloud Computing and Google Cloud Platform.",
      "Mentored 200+ students on containerization and cloud fundamentals.",
    ],
    tags: ["GCP", "Cloud Computing", "Docker", "Workshops"],
  },
];

