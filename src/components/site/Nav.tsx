import logo from "@/assets/title-crm.png";

const navLinks = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Integrations", href: "/integrations" },
  { label: "Resources", href: "/resources" },
  { label: "Pricing", href: "/pricing" },
];

export function Nav() {
  const current = typeof window !== "undefined" ? window.location.pathname : "/";

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-navy-deep/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <img src={logo} alt="Title CRM" className="h-10 w-auto brightness-0 invert" />
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-white/70">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`hover:text-white transition ${current === l.href ? "text-white font-medium" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="/#demo" className="hidden sm:inline text-sm text-white/70 hover:text-white px-3">Sign in</a>
          <a
            href="/#demo"
            className="inline-flex items-center rounded-md bg-electric-gradient px-4 py-2 text-sm font-medium text-white hover:opacity-95 transition shadow-glow"
          >
            Book a demo
          </a>
        </div>
      </div>
    </header>
  );
}
