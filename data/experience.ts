export interface Experience {
  role: string;
  org: string;
  dates: string;
  location?: string;
  description: string;
  tags: string[];
}

// Newest first
export const experience: Experience[] = [
  {
    role: "Tech Executive",
    org: "HackTrent",
    dates: "2025 – present",
    location: "Peterborough, ON",
    description:
      "Part of the team that runs Trent's hackathon. I build the event website with the team in Agile sprints (the 2026 site took 200+ applications) and designed the brand kit: 40+ assets for 250+ participants.",
    tags: ["React", "Vite", "Figma", "Agile"],
  },
  {
    role: "Generation YES Intern",
    org: "Speak Out Sisterhood",
    dates: "Sep – Nov 2026",
    location: "Remote",
    description:
      "An 8-week research and proposal program for women in STEM. Worked with a team on a women's health awareness project with partner organization Girl Up Singapore, and built Ask Orchid as my individual solution.",
    tags: ["Research", "Women's health", "RAG"],
  },
  {
    role: "Student Marker",
    org: "Trent University",
    dates: "Fall 2026",
    location: "Peterborough, ON",
    description:
      "Marking assignments for COIS 3400H Database Management Systems.",
    tags: ["SQL", "Databases"],
  },
];