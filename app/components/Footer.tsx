export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-10 pt-4 text-center text-[13px] text-navy-soft md:px-8">
      © {new Date().getFullYear()} Suha Qazi · built with Next.js and Tailwind ·{" "}
      <a
        href="#top"
        className="underline underline-offset-4 hover:text-coral-dark"
      >
        back to top ↑
      </a>
    </footer>
  );
}
