export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold tracking-tight transition-colors hover:text-accent"
        >
          Varshini<span className="text-accent">.</span>
        </a>

        {/* Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <a
            href="#about"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            About
          </a>

          <a
            href="#skills"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            Projects
          </a>

          <a
            href="#education"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            Education
          </a>

          <a
            href="#contact"
            className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            Contact
          </a>
        </div>

        {/* Mobile contact button */}
        <a
          href="#contact"
          className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent md:hidden"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}