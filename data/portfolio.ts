export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  previewImage?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
}

export const PROFILE = {
  brandName: "SHAHZAD M P",
  firstName: "Shahzad",
  headline: "I build reliable software.",
  subheadline:
    "Full-stack developer focused on backend systems, clean interfaces, and scalable applications.",
  status: "Open to opportunities",
  githubUrl: "https://github.com/SHAHZADMP",
  linkedinUrl: "https://www.linkedin.com/in/shahzadmp",
  email: "allushahzad9@gmail.com",
  about:
    "B.Tech AI & Data Science undergraduate passionate about building practical full-stack web applications, clean APIs, and intelligent software systems.",
};

export const TECH_STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "Bun",
  "Express",
  "PostgreSQL",
  "Prisma",
  "Git",
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "MOTION READER",
    description: "AI-based stabilized PDF viewer using device gyroscope sensors.",
    tags: ["Kotlin", "Android", "Sensor Fusion"],
    repoUrl: "https://github.com/yourusername/motion-reader",
  },
  {
    id: "2",
    title: "GUARDIANX VAULT",
    description: "AI-powered secure personal digital life vault architecture.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    repoUrl: "https://github.com/yourusername/guardianx",
  },
  {
    id: "3",
    title: "CROWD SOLVE",
    description: "Public intelligence platform designed for structured investigations.",
    tags: ["React", "Express", "Prisma"],
    repoUrl: "https://github.com/yourusername/crowd-solve",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "1",
    role: "Full-Stack Development Intern",
    organization: "Current Internship",
    period: "2026",
  },
  {
    id: "2",
    role: "B.Tech in AI & Data Science",
    organization: "Eranad Knowledge City Technical Campus",
    period: "2023 – Present",
  },
  {
    id: "3",
    role: "Open Source & Academic Projects",
    organization: "GitHub & Campus Tech Fests",
    period: "2024 – 2026",
  },
];