import type { LocalizedText } from "../i18n/language";

export type SkillGroup = {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  items: string[];
  featured?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: {
      en: "Frontend",
      vi: "Frontend",
    },
    caption: {
      en: "Interfaces, interactions and client-side logic.",
      vi: "Giao diện, tương tác và logic phía client.",
    },
    items: ["HTML", "CSS", "JavaScript", "ReactJS", "TypeScript"],
    featured: true,
  },
  {
    id: "mobile",
    title: {
      en: "Mobile Development",
      vi: "Phát triển ứng dụng di động",
    },
    caption: {
      en: "Cross-platform application development.",
      vi: "Phát triển ứng dụng đa nền tảng.",
    },
    items: ["Dart", "Flutter"],
  },
  {
    id: "backend",
    title: {
      en: "Backend",
      vi: "Backend",
    },
    caption: {
      en: "Server-side fundamentals and APIs.",
      vi: "Kiến thức cơ bản phía máy chủ và API.",
    },
    items: ["Node.js", "Python"],
  },
  {
    id: "database",
    title: {
      en: "Database / BaaS",
      vi: "Cơ sở dữ liệu / BaaS",
    },
    caption: {
      en: "Data storage and backend services.",
      vi: "Lưu trữ dữ liệu và dịch vụ backend.",
    },
    items: ["Supabase", "Firebase"],
  },
  {
    id: "tools",
    title: {
      en: "Development Tools",
      vi: "Công cụ phát triển",
    },
    caption: {
      en: "Everyday workflow and version control.",
      vi: "Quy trình làm việc và quản lý phiên bản hằng ngày.",
    },
    items: ["Git", "GitHub", "VS Code"],
  },
];
