export type BentoSpan = "wide" | "tall" | "standard";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
  span: BentoSpan;
  featured?: boolean;
  highlights?: string[];
  imageUrl: string;
  imageAlt: string;
}

export const PROJECTS: Project[] = [
  {
    id: "ledger-pulse",
    title: "LedgerPulse",
    tagline: "Full-stack personal finance and monthly budget tracker",
    description:
      "Relational expense and account manager built with integer-cent arithmetic, category budgets, and interactive spending breakdowns.",
    techStack: ["React", "TypeScript", "Zustand", "Recharts", "Supabase"],
    repoUrl: "https://github.com/CodeCrusher123",
    span: "wide",
    featured: true,
    highlights: [
      "PostgreSQL schema with Row Level Security across accounts, categories, and transactions",
      "Integer-cent storage to avoid floating-point rounding drift",
    ],
    imageUrl: "/project-screenshots/LedgerPulse__Mockup.webp",
    imageAlt: "LedgerPulse app interface",
  },
  {
    id: "github-repo-finder",
    title: "GitHub Repository Finder",
    tagline: "Debounced GitHub search with serverless token proxying",
    description:
      "Search and filter public repositories by language, stars, and forks with instant cancellation of stale network requests.",
    techStack: ["React", "TypeScript", "Vercel Functions", "CSS3"],
    repoUrl: "https://github.com/CodeCrusher123/github-repo-finder",
    liveUrl: "https://github-repo-finder-dun.vercel.app/",
    span: "standard",
    imageUrl: "/project-screenshots/GithubRepoFinder__Mockup.webp",
    imageAlt: "GitHub Repository Finder app interface",
  },
  {
    id: "weather-dashboard",
    title: "Weather Dashboard 2.0",
    tagline: "Geocoded forecasts with hourly temperature and rain charts",
    description:
      "Location-based weather explorer featuring persistent dark/light themes and responsive Recharts visualizations.",
    techStack: ["React", "TypeScript", "Recharts", "REST API"],
    repoUrl:
      "https://github.com/CodeCrusher123/zustand-react-weather-dashboard",
    liveUrl: "https://zustand-react-weather-dashboard.vercel.app/",
    span: "standard",
    imageUrl: "/project-screenshots/WeatherDashboard__Mockup.webp",
    imageAlt: "Weather Dashboard 2.0 app interface",
  },
  {
    id: "tech-store",
    title: "TechStore",
    tagline: "E-commerce storefront with persistent cart and theme state",
    description:
      "Product catalog and cart workflow powered by React Context, custom localStorage hooks, and modal auth state.",
    techStack: ["React", "JavaScript", "Context API", "CSS3"],
    repoUrl: "https://github.com/CodeCrusher123/techstore",
    liveUrl: "https://techstore-one-vert.vercel.app/",
    span: "standard",
    imageUrl: "/project-screenshots/Techstore__Mockup.webp",
    imageAlt: "TechStore app interface",
  },
];
