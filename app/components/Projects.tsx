import { projects, type Project } from "@/data/projects";
import { Sticker } from "./Sticker";

function Placeholder({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center text-sm ${
        dark ? "bg-navy-deep text-navy-haze" : "bg-navy-mist text-navy-soft"
      } ${className}`}
    >
      Screenshot coming soon
    </div>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <article className="mb-6 flex flex-col gap-10 rounded-3xl bg-navy p-8 text-cream md:p-10 lg:flex-row lg:items-center">
      <div className="min-w-0 flex-1">
        <div className="mb-4 flex flex-wrap gap-2.5">
          <Sticker color="coral" small>Featured · {p.date}</Sticker>
          {p.live && (
            <span className="rounded border border-navy-haze px-2.5 py-0.5 text-xs text-navy-mist">
              Live
            </span>
          )}
        </div>
        <h3 className="mb-3.5 font-display text-[44px] font-bold leading-[1.05]">{p.title}</h3>
        <p className="mb-6 text-[17px] text-navy-mist">{p.description}</p>
        {p.stats && (
          <div className="mb-6 flex flex-wrap gap-7">
            {p.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-butter">{s.value}</p>
                <p className="text-[13px] text-navy-haze">{s.label}</p>
              </div>
            ))}
          </div>
        )}
        <p className="mb-6 font-mono text-xs text-navy-haze">{p.tech.join(" / ")}</p>
        <div className="flex flex-wrap gap-3">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-cream px-5 py-2.5 font-semibold text-navy transition hover:bg-butter"
            >
              {p.liveLabel ?? "Visit site"} ↗
            </a>
          )}
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-[1.5px] border-cream px-[18px] py-[9.5px] font-semibold text-cream transition hover:bg-cream hover:text-navy"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
      {p.image ? (
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          className="h-[340px] w-full rounded-2xl object-cover lg:w-[45%]"
        />
      ) : (
        <Placeholder dark className="h-[340px] w-full rounded-2xl lg:w-[45%]" />
      )}
    </article>
  );
}

const tilts = [3, -3, 2, -2];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <article className="flex flex-col gap-3 rounded-[20px] border-[1.5px] border-navy bg-cream p-6 transition hover:-translate-y-1 hover:shadow-[0_8px_0_#1E3A5F]">
      {p.image ? (
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          className="h-[170px] w-full rounded-xl object-cover"
        />
      ) : (
        <Placeholder className="h-[170px] rounded-xl" />
      )}
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-[26px] font-bold">{p.title}</h3>
        {p.badge && (
          <Sticker color={p.badge.color} tilt={tilts[i % tilts.length]} small>
            {p.badge.label}
          </Sticker>
        )}
      </div>
      <p className="text-[15px] text-navy-soft">{p.description}</p>
      <p className="mt-auto font-mono text-xs text-navy-soft">{p.tech.join(" / ")}</p>
      {(p.live || p.github) && (
        <div className="flex gap-4 text-sm font-semibold">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="underline decoration-coral decoration-2 underline-offset-4 hover:text-coral-dark">
              {p.liveLabel ?? "Live site"} ↗
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="underline decoration-coral decoration-2 underline-offset-4 hover:text-coral-dark">
              GitHub ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="border-y-[1.5px] border-navy bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label">02 / selected work</p>
            <h2 className="section-title">Things I&apos;ve built</h2>
          </div>
          <p className="font-hand text-2xl text-coral-dark">newest first ↓</p>
        </div>

        {featured && <FeaturedCard p={featured} />}

        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <ProjectCard key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}