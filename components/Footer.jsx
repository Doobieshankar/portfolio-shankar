const Footer = () => (
  <footer className="border-t border-border">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 font-mono text-xs text-muted-foreground sm:flex-row">
      <p>© {new Date().getFullYear()} Shankar D</p>
      <p>Built with Next.js, Three.js & Tailwind CSS</p>
    </div>
  </footer>
);

export default Footer;
