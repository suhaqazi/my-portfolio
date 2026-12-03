const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
];

export function Navbar() {
  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-8">
      <a href="#top" className="font-display text-[22px] font-bold text-navy">
        suha<span className="text-coral">.</span>
      </a>
      <nav className="flex flex-wrap items-center gap-6 text-[15px] font-medium md:gap-7">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="hover:text-coral-dark">
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          className="rounded-full bg-navy px-4 py-2 text-cream transition hover:bg-navy-soft"
        >
          Let&apos;s talk ↗
        </a>
      </nav>
    </header>
  );
}
