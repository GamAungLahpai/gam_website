const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur supports-[backdrop-filter]:bg-slate-950/50">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <a
          href="#home"
          className="text-sm font-semibold tracking-tight text-slate-100 no-underline transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-0"
          aria-label="Go to Home"
        >
          Gam
        </a>

        <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-slate-300 no-underline transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-0 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white/40 after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-slate-100 no-underline shadow-sm ring-1 ring-white/10 transition hover:bg-white/15 hover:ring-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-0"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
