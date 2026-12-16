export interface AboutContent {
  eyebrow: string;
  title: string;
  meta: { label: string; value: string }[];
  paragraphs: string[];
  quote: {
    lead: string;
    body: string;
  };
  hobby: {
    text: string;
    linkLabel: string;
    href: string;
  };
}

export const about: AboutContent = {
  eyebrow: "Who I am",
  title: "About",

  meta: [
    {
      label: "Focus",
      value: "Frontend engineering, comfortable across the stack",
    },
    {
      label: "Stack",
      value: "TypeScript, React, Zustand, Supabase",
    },
    {
      label: "Available",
      value: "Open to frontend roles",
    },
  ],

  paragraphs: [
    "I'm Nilakesh, a frontend developer with a B.Tech in Electronics and Communication Engineering (2024). I'm looking for a frontend role. I'm comfortable with the backend basics too, and I'm happy to learn more of it on the job.",

    "I've liked coding since 11th standard, but my degree had very little of it and the course load left no room for it. After graduating I went for government exams, including telecom ones like BSNL that my ECE background made me eligible for. I didn't qualify, and the result didn't bother me much. In August 2025 I went back to what I'd wanted to do all along and started learning to code properly.",

    "For every new concept I build something with it. That's how I went from HTML, CSS and JavaScript to TypeScript, React and Zustand.",
  ],

  quote: {
    lead: "I learn without tutorials.",
    body: "I read documentation, search for what I don't know, and use AI for syntax and the occasional hint — never to write the project for me.",
  },

  hobby: {
    text: "Away from the screen, I photograph nature, rain, birds, street scenes and skies.",
    linkLabel: "See my photos on Instagram",
    href: "https://instagram.com/YOUR_HANDLE",
  },
};
