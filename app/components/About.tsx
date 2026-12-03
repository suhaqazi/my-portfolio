const ICONS = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.18.0/icons";

const toolkit = [
  {
    group: "Languages",
    items: [
      { name: "JavaScript", icon: "javascript/javascript-original" },
      { name: "TypeScript", icon: "typescript/typescript-original" },
      { name: "Python", icon: "python/python-original" },
      { name: "Java", icon: "java/java-original" },
      { name: "C#", icon: "csharp/csharp-original" },
      { name: "C", icon: "c/c-original" },
      { name: "PHP", icon: "php/php-original" },
      { name: "HTML", icon: "html5/html5-original" },
      { name: "CSS", icon: "css3/css3-original" },
    ],
  },
  {
    group: "Frameworks",
    items: [
      { name: "React", icon: "react/react-original" },
      { name: "Next.js", icon: "nextjs/nextjs-original" },
      { name: "Node.js", icon: "nodejs/nodejs-original" },
      { name: "FastAPI", icon: "fastapi/fastapi-original" },
      { name: "Tailwind", icon: "tailwindcss/tailwindcss-original" },
      { name: "Vite", icon: "vitejs/vitejs-original" },
    ],
  },
  {
    group: "Data and cloud",
    items: [
      { name: "Supabase", icon: "supabase/supabase-original" },
      { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
      { name: "MySQL", icon: "mysql/mysql-original" },
      { name: "Docker", icon: "docker/docker-original" },
      { name: "Google Cloud", icon: "googlecloud/googlecloud-original" },
      { name: "Vercel", icon: "vercel/vercel-original" },
    ],
  },
  {
    group: "Tools and design",
    items: [
      { name: "Git", icon: "git/git-original" },
      { name: "GitHub", icon: "github/github-original" },
      { name: "Postman", icon: "postman/postman-original" },
      { name: "VS Code", icon: "vscode/vscode-original" },
      { name: "Figma", icon: "figma/figma-original" },
      { name: "Illustrator", icon: "illustrator/illustrator-plain" },
    ],
  },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:px-8">
      <div className="mb-16 flex flex-col gap-10 lg:flex-row lg:items-end">
        <div className="min-w-0 flex-[3]">
          <p className="section-label">04 / about me</p>
          <h2 className="section-title mb-6">
            Developer first, a bit of a designer too
          </h2>
          <p className="mb-4 text-[17px] text-navy-soft">
            I&apos;m a 4th-year CS student at Trent. I started out on front
            ends, and now I like owning the whole thing: the UI, the API, the
            database, and getting it deployed.
          </p>
          <p className="text-[17px] text-navy-soft">
            I care most about building tech for women, and about the people side
            of software, which is why I spend so much time around hackathons and
            Rewriting the Code.
          </p>
        </div>
        <div className="min-w-0 flex-[2] rounded-2xl border-[1.5px] border-dashed border-coral bg-white px-6 py-5">
          <p className="mb-1.5 font-hand text-2xl text-coral-dark">
            right now →
          </p>
          <p className="text-[15px]">
            Adding CI/CD to Ask Orchid, helping run HackTrent 2026, and looking
            for new grad roles for 2027.
          </p>
        </div>
      </div>

      <h3 className="mb-6 font-display text-3xl font-bold">My toolkit</h3>
      <div className="grid gap-8 md:grid-cols-2">
        {toolkit.map((g) => (
          <div key={g.group}>
            <p className="mb-3 font-mono text-[13px] text-navy-soft">
              {g.group}
            </p>
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
              {g.items.map((t) => (
                <li
                  key={t.name}
                  className="flex flex-col items-center gap-2 rounded-xl border-[1.5px] border-navy/15 bg-white px-2 py-3 transition hover:-translate-y-0.5 hover:border-navy"
                >
                  <img
                    src={`${ICONS}/${t.icon}.svg`}
                    alt=""
                    width={36}
                    height={36}
                    loading="lazy"
                    className="h-9 w-9"
                  />
                  <span className="text-center text-xs font-medium">
                    {t.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
