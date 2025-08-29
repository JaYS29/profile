export type SkillGroup = { title: string; items: string[] };
export type Experience = {
  role: string;
  company: string;
  from: string;
  to: string;
  bullets: string[];
};
export type Education = { title: string; institution: string; years: string };
export type Language = { name: string; level: string; icon: string };

export const achievements: string[] = [
  "Delivered secure, scalable solutions in Agile teams",
  "Developed applications used daily by thousands of users",
  "Built mobile apps with Ionic and Python, including payments and notifications",
  "Optimized database queries, reducing response times",
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux",
      "Zustand",
      "Tailwind",
      "Material UI",
      "Framer Motion",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "GraphQL",
      "REST",
      "Prisma",
      "TypeORM",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    items: ["Docker", "Kubernetes", "GCP", "CI/CD", "GitHub Actions"],
  },
  { title: "Mobile", items: ["React Native", "Ionic"] },
];

export const experience: Experience[] = [
  {
    role: "Programmer Analyst",
    company: "RENAPER",
    from: "Aug 2013",
    to: "Present",
    bullets: [
      "Developed and maintained enterprise applications using React, Material UI, NodeJS, and SQL Server.",
      "Implemented REST and GraphQL APIs for processing large datasets.",
      "Optimized queries reducing response times by 40%.",
      "Delivered secure, scalable solutions in Agile teams.",
    ],
  },
  {
    role: "System Administrator",
    company: "RENAPER",
    from: "Jan 2006",
    to: "Aug 2013",
    bullets: [
      "Managed Windows and Linux infrastructure, Active Directory, and database servers.",
      "Implemented deployment pipelines and automated backups.",
    ],
  },
  {
    role: "Fullstack Developer (Freelance)",
    company: "TUWA",
    from: "Jul 2018",
    to: "Dec 2018",
    bullets: [
      "Developed TUWA Customer and Staff mobile apps using Ionic and Python backend.",
      "Integrated booking, payment, and notification systems.",
      "Handled full software lifecycle from architecture to deployment.",
    ],
  },
];

export const education: Education[] = [
  {
    title: "Informatics Engineering",
    institution: "Universidad del CEMA",
    years: "2016 – 2018",
  },
  {
    title: "Systems Analyst",
    institution: "Universidad del CEMA",
    years: "2013 – 2015",
  },
];

export const languages: Language[] = [
  { name: "Spanish", level: "Native", icon: "🇪🇸" },
  {
    name: "English",
    level: "Upper-Intermediate (fluent technical communication)",
    icon: "🇬🇧",
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "languages", label: "Languages" },
  { id: "contact", label: "Contact" },
];
