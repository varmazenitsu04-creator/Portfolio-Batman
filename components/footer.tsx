import { navLinks, person, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line py-10">
      <div className="shell flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          <p className="font-mono text-[0.68rem] tracking-[0.14em] text-ash">
            © {new Date().getFullYear()} {person.name} · {site.handle}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-[0.68rem] tracking-[0.14em] text-ash uppercase transition-colors duration-300 hover:text-bone"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#top"
                className="font-mono text-[0.68rem] tracking-[0.14em] text-ember uppercase transition-opacity duration-300 hover:opacity-70"
              >
                Back to top ↑
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
