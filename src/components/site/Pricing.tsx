const tiers = [
  {
    name: "Growth",
    price: "$49",
    desc: "For small distributors and service businesses getting organized.",
    features: ["Up to 10 seats", "Order pipelines", "Customer profiles", "Email & chat support", "50+ integrations"],
    tint: "bg-mint",
  },
  {
    name: "Business",
    price: "$129",
    desc: "For wholesalers, manufacturers and logistics teams scaling operations.",
    features: ["Up to 50 seats", "Workflow automation", "BI dashboards", "Mobile apps", "Priority support"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For enterprise operations teams with multi-region requirements.",
    features: ["Unlimited seats", "SSO, SCIM, audit logs", "Dedicated CSM", "SOC 2 + ISO 27001", "99.99% SLA"],
    tint: "bg-peach",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-butter py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-sm font-medium text-electric uppercase tracking-widest">Pricing</div>
          <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
            Pricing that <span className="italic">scales with you.</span>
          </h2>
          <p className="mt-5 text-foreground/65">
            Per-seat pricing in USD and AUD. Annual contracts available. No setup fees.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={
                "relative rounded-[2rem] p-8 border transition " +
                (t.featured
                  ? "bg-navy text-white border-transparent shadow-card md:scale-[1.04]"
                  : `${t.tint} border-border/50`)
              }
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white text-navy px-4 py-1 text-xs font-medium border border-border">
                  Most popular
                </div>
              )}
              <div className={"text-xs font-medium uppercase tracking-widest " + (t.featured ? "text-white/70" : "text-electric")}>
                {t.name}
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className={"font-serif-display text-6xl " + (t.featured ? "text-white" : "text-navy")}>{t.price}</span>
                {t.price !== "Custom" && <span className={t.featured ? "text-white/60 text-sm" : "text-foreground/55 text-sm"}>/seat/mo</span>}
              </div>
              <p className={"mt-3 text-sm " + (t.featured ? "text-white/70" : "text-foreground/70")}>{t.desc}</p>
              <a
                href="#demo"
                className={
                  "mt-6 block text-center rounded-full px-5 py-3 text-sm font-medium transition " +
                  (t.featured
                    ? "bg-white text-navy hover:opacity-95"
                    : "bg-navy text-white hover:bg-navy-deep")
                }
              >
                {t.price === "Custom" ? "Talk to sales" : "Start free trial"}
              </a>
              <ul className="mt-7 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className={"flex gap-3 text-sm " + (t.featured ? "text-white/85" : "text-foreground")}>
                    <span className={t.featured ? "text-white" : "text-electric"}>✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
