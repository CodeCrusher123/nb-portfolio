export type GridSpan = "featured" | "tall" | "wide" | "standard";

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featuredImage?: string;
  gridSpan: GridSpan;
  category: "Full-Stack" | "React & TS" | "Node & CLI" | "Vanilla Web";
}

export const projectsData: Project[] = [
  {
    id: "ledger-pulse",
    title: "LedgerPulse",
    description:
      "Full-stack personal finance tracker featuring integer-cent precision accounting, multi-account analytics, and interactive category budgets.",
    techStack: ["React", "TypeScript", "Zustand", "Recharts", "Supabase"],
    githubUrl: "https://github.com/your-username/ledger-pulse",
    liveUrl: "https://ledger-pulse.vercel.app",
    featuredImage: "/images/ledger-pulse.png",
    gridSpan: "featured",
    category: "Full-Stack",
  },
  {
    id: "weather-dashboard",
    title: "Daily Metrics",
    description:
      "Real-time weather monitoring app featuring 24-hour temperature and precipitation trend charts with flash-free dark mode.",
    techStack: ["React", "TypeScript", "Zustand", "Recharts", "Open-Meteo API"],
    githubUrl: "https://github.com/your-username/weather-dashboard",
    liveUrl: "https://weather-dashboard.vercel.app",
    featuredImage: "/images/weather.png",
    gridSpan: "wide",
    category: "React & TS",
  },
  {
    id: "repo-finder",
    title: "GitHub Repo Finder",
    description:
      "Explore and filter public GitHub repositories with custom client-side pagination and star/fork sorting using React useReducer.",
    techStack: ["React", "TypeScript", "GitHub REST API", "CSS Modules"],
    githubUrl: "https://github.com/your-username/repo-finder",
    liveUrl: "https://repo-finder.vercel.app",
    featuredImage: "/images/repo-finder.png",
    gridSpan: "tall",
    category: "React & TS",
  },
  {
    id: "cli-notes-manager",
    title: "CLI Notes Manager",
    description:
      "Lightweight Node.js CLI tool for managing notes locally with atomic JSON file reads/writes and interactive deletion.",
    techStack: ["Node.js", "TypeScript", "readline", "fs/promises"],
    githubUrl: "https://github.com/your-username/cli-notes-manager",
    gridSpan: "standard",
    category: "Node & CLI",
  },
  {
    id: "techstore",
    title: "TechStore v1.0",
    description:
      "Lightweight Node.js CLI tool for managing notes locally with atomic JSON file reads/writes and interactive deletion.",
    techStack: ["Node.js", "TypeScript", "readline", "fs/promises"],
    githubUrl: "https://github.com/your-username/cli-notes-manager",
    gridSpan: "standard",
    category: "Node & CLI",
  },
];
