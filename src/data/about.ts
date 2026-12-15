export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  hobby: {
    text: string;
    linkLabel: string;
    href: string;
  };
}

export const about: AboutContent = {
  eyebrow: "Who I am",
  title: "About",
  paragraphs: [
    "I'm Nilakesh, a frontend developer with a B.Tech in Electronics and Communication Engineering (2024). I'm looking for a frontend role. I'm comfortable with the backend basics too, and I'm happy to learn more of it on the job.",

    "I've liked coding since 11th standard, but my degree had very little of it and the course load left no room for it. After graduating I went for government exams, including telecom ones like BSNL that my ECE background made me eligible for. I didn't qualify, and the result didn't bother me much. In August 2025 I went back to what I'd wanted to do all along and started learning to code properly.",

    "I learn without tutorials. I read documentation, search for what I don't know, and use AI for syntax and the occasional hint, never to write the project for me. For every new concept I build something with it. That's how I went from HTML, CSS and JavaScript to TypeScript, React and Zustand.",

    "Four projects show where I am right now. GitHub Repo Finder searches GitHub's API through a debounced search box, with useReducer managing the search, filter, sort and pagination state. TechStore is a shopping app with a cart, authentication and persistence, built on React Context. My Weather Analytics Dashboard uses a typed Zustand store, request cancellation and Recharts. LedgerPulse goes furthest: real login, a PostgreSQL database on Supabase, and row-level security so each user only sees their own data.",
  ],
  hobby: {
    text: "Away from the screen, I photograph nature, rain, birds, street scenes and skies.",
    linkLabel: "See my photos on Instagram",
    href: "https://instagram.com/YOUR_HANDLE",
  },
};
