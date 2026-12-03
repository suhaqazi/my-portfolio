export type StickerColor = "coral" | "navy" | "butter" | "outline";

export interface Project {
  id: string;
  title: string;
  date: string;
  description: string;
  tech: string[];
  /** Short label shown as a sticker on the card */
  badge?: { label: string; color: StickerColor };
  /** Big numbers shown on the featured card */
  stats?: { value: string; label: string }[];
  github?: string;
  live?: string;
  liveLabel?: string;
  image?: string;
  featured?: boolean;
}

// Newest first. The one marked `featured` gets the big card at the top.
export const projects: Project[] = [
  {
    id: "ask-orchid",
    title: "Ask Orchid",
    date: "2026",
    featured: true,
    description:
      "A journal for people with PCOS. Ask questions and get answers grounded in the ESHRE 2023 clinical guideline, write whenever you need to, and see patterns in how you've been feeling over time.",
    tech: ["Next.js", "FastAPI", "Gemini", "Supabase pgvector", "Docker", "Cloud Run"],
    stats: [
      { value: "1,119", label: "guideline chunks embedded" },
      { value: "50", label: "eval questions tested" },
    ],
    github: "https://github.com/suhaqazi/pcos-journal", 
    live: "https://ask-orchid.vercel.app",
    liveLabel: "Visit site",
    image: "/images/askorchid.png", 
  },
  {
    id: "femfuel",
    title: "FemFuel",
    date: "2026",
    description:
      "Cycle-phase nutrition recommendations powered by Gemini. Won Hack Days at Trent 2026, and it's what got me building Ask Orchid.",
    tech: ["React", "Vite", "Tailwind", "Gemini"],
    badge: { label: "1st place", color: "butter" },
    github: "https://github.com/suhaqazi/femfuel",
    live: "https://femfuel.vercel.app",
    image: "/images/femfuel-screenshot.png",
  },
  {
    id: "hacktrent-2026",
    title: "HackTrent 2026",
    date: "2026",
    description:
      "The hackathon's site and registration flow. I built the About section and a character-picker registration carousel with a scroll-triggered typewriter effect.",
    tech: ["React", "Vite", "CSS modules", "Agile team"],
    badge: { label: "200+ applicants", color: "coral" },
    live: "https://hacktrent.ca",
    image: "/images/hacktrent26.png",
  },
  {
    id: "aftercredits",
    title: "AfterCredits",
    date: "2025",
    description:
      "Track your watchlist, finished movies and ratings. I wrote the REST API myself in PHP on top of a MySQL database.",
    tech: ["React", "PHP", "MySQL", "REST"],
    badge: { label: "4,000+ movies", color: "navy" },
    github: "https://github.com/suhaqazi/aftercredits",
    live: "https://youtu.be/FbNFeYvCFLg",
    liveLabel: "Watch demo",
    image: "/images/Aftercredits.png",
  },
  {
    id: "hacktrent-brand",
    title: "HackTrent brand kit",
    date: "2025",
    description:
      "Website layouts, badges and merch for a hackathon of 250+ participants, designed in Figma and Illustrator.",
    tech: ["Figma", "Illustrator", "UI design"],
    badge: { label: "40+ assets", color: "outline" },
    image: "/images/hacktrent.png",
  },
];