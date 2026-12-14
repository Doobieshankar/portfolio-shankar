const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
];

const Navbar = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <a href="#top" className="font-mono text-sm font-semibold tracking-tight">
        <span className="text-accent">~/</span>shankar
      </a>
      <ul className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="transition-colors hover:text-foreground">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition hover:brightness-110"
      >
        Get in touch
      </a>
    </nav>
  </header>
);

export default Navbar;
