import logo from "@/assets/title-crm.png";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <img src={logo} alt="Title CRM" className="h-10 w-auto brightness-0 invert" />
          <p className="mt-4 text-sm">Close more. Serve better. Built for title & order-driven teams across the US and Australia.</p>
        </div>

        {[
          { h: "Platform", l: [{ label: "Pipelines", href: "#" }, { label: "Automation", href: "#" }, { label: "Analytics", href: "#" }, { label: "Mobile", href: "#" }] },
          { h: "Company", l: [{ label: "About", href: "/about" }, { label: "Customers", href: "/customers" }, { label: "Careers", href: "/careers" }] },
          { h: "Resources", l: [{ label: "Docs", href: "#" }, { label: "API", href: "#" }, { label: "Security", href: "#" }, { label: "Status", href: "#" }] },
        ].map((c) => (
          <div key={c.h}>
            <div className="text-white font-medium text-sm">{c.h}</div>
            <ul className="mt-4 space-y-2 text-sm">
              {c.l.map((i) => <li key={i.label}><a href={i.href} className="hover:text-white transition">{i.label}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-6 text-xs text-white/40 text-center">
        © 2026 Order CRM Inc. · SOC 2 Type II · ISO 27001 · GDPR · CCPA
      </div>
    </footer>
  );
}
