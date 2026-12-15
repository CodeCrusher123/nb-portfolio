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
    id: "state-data",
    title: "State & Data Flow",
    shortTitle: "State",
    subtitle: "Client-side state, API calls and data display",
    skills: [
      {
        name: "Zustand",
        context: "Typed stores with localStorage persistence",
      },
      {
        name: "Context & Reducers",
        context: "useReducer for multi-step UI state",
      },
      {
        name: "REST APIs",
        context: "Fetch with AbortController cancellation and error states",
      },
      {
        name: "Recharts",
        context: "Charts for financial and weather data",
      },
    ],
  },
  {
    id: "styling-motion",
    title: "Styling & Motion",
    shortTitle: "Styling",
    subtitle: "Responsive layouts in plain CSS, animated with Motion",
    skills: [
      {
        name: "CSS3",
        context: "Grid, Flexbox, custom properties, glassmorphism",
      },
      {
        name: "Motion",
        context: "Layout animations, AnimatePresence, whileInView reveals",
      },
      {
        name: "Responsive Design",
        context: "Mobile-first layouts, fluid type, matchMedia-based behaviour",
      },
    ],
  },
  {
    id: "core-frontend",
    title: "Core Frontend",
    shortTitle: "Frontend",
    subtitle: "React interfaces written in TypeScript",
    skills: [
      {
        name: "React",
        context: "Custom hooks, component composition, effects",
      },
      {
        name: "TypeScript",
        context: "Strict mode, discriminated unions, generics",
      },
      {
        name: "JavaScript (ES6+)",
        context: "Closures, async/await, map/filter/reduce",
      },
      { name: "HTML5", context: "Semantic elements and accessible structure" },
    ],
  },
  {
    id: "tooling",
    title: "Tooling & Deployment",
    shortTitle: "Tooling",
    subtitle: "Builds, version control and deployment",
    skills: [
      { name: "Vite", context: "Dev server and production builds" },
      {
        name: "Git & GitHub",
        context: "Feature branches and readable commit history",
      },
      {
        name: "Vercel",
        context: "Git-based deploys and a serverless API proxy",
      },
    ],
  },
  {
    id: "exploring",
    title: "Backend Basics & Exploring",
    shortTitle: "Backend",
    subtitle: "Supabase and Node.js, as used in my full-stack projects",
    skills: [
      {
        name: "Supabase & PostgreSQL",
        context: "Relational schemas, Auth and RLS policies",
      },
      {
        name: "Node.js",
        context: "File system scripts and serverless handlers",
      },
    ],
  },
];
