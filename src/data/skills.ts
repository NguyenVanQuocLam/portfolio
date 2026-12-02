export type SkillGroup = {
  id: string;
  title: string;
  caption: string;
  items: string[];
  featured?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    caption: "Interfaces, interactions and client-side logic.",
    items: ["HTML", "CSS", "JavaScript", "ReactJS", "TypeScript"],
    featured: true,
  },
  {
    id: "mobile",
    title: "Mobile Development",
    caption: "Cross-platform application development.",
    items: ["Dart", "Flutter"],
  },
  {
    id: "backend",
    title: "Backend",
    caption: "Server-side fundamentals and APIs.",
    items: ["Node.js", "Python"],
  },
  {
    id: "database",
    title: "Database / BaaS",
    caption: "Data storage and backend services.",
    items: ["Supabase", "Firebase"],
  },
  {
    id: "tools",
    title: "Development Tools",
    caption: "Everyday workflow and version control.",
    items: ["Git", "GitHub", "VS Code"],
  },
];
