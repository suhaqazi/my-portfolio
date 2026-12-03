import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label !text-navy-haze">03 / experience</p>
            <h2 className="section-title">Where I&apos;ve worked</h2>
          </div>
          <a
            href="/SuhaQazi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-hand text-2xl text-butter hover:underline"
          >
            full resume ↗
          </a>
        </div>

        <ol className="border-t border-navy-haze/40">
          {experience.map((job) => (
            <li
              key={job.role + job.org}
              className="grid gap-3 border-b border-navy-haze/40 py-8 transition md:grid-cols-[200px_1fr] md:gap-10 md:px-4 md:hover:bg-navy-deep"
            >
              <div>
                <p className="font-mono text-sm text-butter">{job.dates}</p>
                {job.location && (
                  <p className="text-sm text-navy-haze">{job.location}</p>
                )}
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold md:text-[28px]">
                  {job.role} <span className="text-coral">@ {job.org}</span>
                </h3>
                <p className="mt-2 max-w-2xl text-navy-mist">
                  {job.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-navy-haze/60 px-2.5 py-0.5 text-xs text-navy-mist"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
