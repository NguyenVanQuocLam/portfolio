export type ProjectFeature = {
  title: string;
  detail: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  overview: string;
  role: string;
  repo: string;
  demo: string;
  features: ProjectFeature[];
  stack: string[];
  preview: "sentinelops" | "taskflow";
};

export const projects: Project[] = [
  {
    slug: "sentinelops",
    name: "SentinelOps",
    tagline: "Fleet Management Dashboard",
    overview:
      "SentinelOps is an IoT fleet management dashboard designed to monitor and manage connected devices across multiple sites.",
    role: "Solo Developer",
    repo: "https://github.com/NguyenVanQuocLam/SentinelOps-Fleet-Management",
    demo: "https://sentinelops-fleet-management.qlam162004.workers.dev/",
    features: [
      {
        title: "Fleet overview",
        detail: "Device status, KPIs, telemetry charts and recent alerts.",
      },
      {
        title: "Sites management",
        detail: "Hierarchical navigation, search, filtering and CRUD.",
      },
      {
        title: "Devices management",
        detail: "Health, battery levels, signal strength and firmware.",
      },
      {
        title: "Telemetry explorer",
        detail: "Explore telemetry data collected from connected devices.",
      },
      {
        title: "Real-time monitoring",
        detail: "Live events delivered through WebSocket connections.",
      },
      {
        title: "Alerts & incidents",
        detail: "Monitor severity levels and manage incident workflows.",
      },
      {
        title: "Device commands",
        detail: "Dispatch commands and track execution history.",
      },
      {
        title: "Authentication & RBAC",
        detail: "Admin, Operator and Viewer permission levels.",
      },
      {
        title: "Responsive interface",
        detail: "Layouts for mobile, tablet and desktop screens.",
      },
    ],
    stack: [],
    preview: "sentinelops",
  },
  {
    slug: "taskflow",
    name: "TaskFlow",
    tagline: "Personal Task Management",
    overview:
      "TaskFlow is a personal task management application designed to help users organize and manage their tasks.",
    role: "Solo Developer",
    repo: "https://github.com/NguyenVanQuocLam/taskflow",
    demo: "https://taskflow-peach-ten.vercel.app/",
    features: [
      {
        title: "Task management",
        detail: "Create, view, update and delete tasks.",
      },
      {
        title: "Filtering & search",
        detail: "Filter by status, priority, project and due date.",
      },
      {
        title: "Task statistics",
        detail: "Task statistics and summary overviews.",
      },
      {
        title: "Category management",
        detail: "Create and manage task categories.",
      },
      {
        title: "Workspace settings",
        detail: "Manage user profile and workspace preferences.",
      },
      {
        title: "Authentication",
        detail: "Register, log in and log out.",
      },
      {
        title: "Database integration",
        detail: "Persist application data.",
      },
    ],
    stack: [],
    preview: "taskflow",
  },
];
