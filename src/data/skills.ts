export interface SkillItem {
  name: string;
  context?: string; // Concrete proof of usage without fluff
}

export interface SkillCategory {
  id:
    | "core-frontend"
    | "state-data"
    | "styling-motion"
    | "tooling"
    | "exploring";
  title: string;
  shortTitle: string;
  subtitle: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "core-frontend",
    title: "Core Frontend",
    shortTitle: "Frontend",
    subtitle: "Type-safe component architecture and modern browser APIs",
    skills: [
      {
        name: "React",
        context: "Custom hooks, composition, lifecycle control",
      },
      {
        name: "TypeScript",
        context: "Strict typing, discriminated unions, generics",
      },
      {
        name: "JavaScript (ES6+)",
        context: "Closures, async/await, array transformations",
      },
      { name: "HTML5", context: "Semantic markup & accessible structure" },
    ],
  },
  {
    id: "state-data",
    title: "State & Data Flow",
    shortTitle: "State",
    subtitle: "Predictable client state and resilient API integration",
    skills: [
      { name: "Zustand", context: "Typed stores & localStorage persistence" },
      {
        name: "Context & Reducers",
        context: "Normalized state & complex UI transitions",
      },
      {
        name: "REST APIs",
        context: "Fetch, AbortController cancellation, error states",
      },
      {
        name: "Recharts",
        context: "Interactive financial & weather visualizations",
      },
    ],
  },
  {
    id: "styling-motion",
    title: "Styling & Motion",
    shortTitle: "Styling",
    subtitle: "Hand-crafted responsive layouts and GPU-friendly choreography",
    skills: [
      {
        name: "CSS3",
        context: "Grid, Flexbox, custom properties, glassmorphism",
      },
      {
        name: "Motion",
        context: "Layout transitions, AnimatePresence, scroll reveals",
      },
      {
        name: "Responsive Design",
        context: "Mobile-first fluid typography & viewports",
      },
    ],
  },
  {
    id: "tooling",
    title: "Tooling & Deployment",
    shortTitle: "Tooling",
    subtitle: "Build pipelines, version control, and edge proxies",
    skills: [
      { name: "Vite", context: "Fast dev server & production bundling" },
      {
        name: "Git & GitHub",
        context: "Feature branching & clean commit history",
      },
      { name: "Vercel", context: "CI/CD deployments & serverless API proxies" },
    ],
  },
  {
    id: "exploring",
    title: "Backend Basics & Exploring",
    shortTitle: "Backend",
    subtitle:
      "Foundational server and database work powering full-stack projects",
    skills: [
      {
        name: "Supabase & PostgreSQL",
        context: "Relational schemas, Auth & RLS policies",
      },
      {
        name: "Node.js",
        context: "File system utilities & serverless handlers",
      },
    ],
  },
];
