import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { useState } from "react";

const tiers = [
  {
    name: "Growth",
    monthly: 49,
    annual: 39,
    desc: "For small title companies and service businesses getting organized.",
    tint: "bg-mint",
    features: [
      "Up to 10 seats",
      "3 active pipelines",
      "Customer profiles (up to 1,000)",
      "Basic workflow automation",
      "Email & chat support",
      "50+ integrations",
      "Mobile app (iOS & Android)",
      "14-day data retention",
    ],
    cta: "Start free trial",
    ctaStyle: "border border-navy text-navy hover:bg-navy hover:text-white",
  },
  {
    name: "Business",
    monthly: 129,
    annual: 99,
    desc: "For growing wholesalers, distributors, and logistics teams scaling operations.",
    featured: true,
    features: [
      "Up to 50 seats",
      "Unlimited pipelines",
      "Unlimited customers",
      "Advanced workflow automation",
      "BI dashboards & forecasting",
      "Priority support (4hr SLA)",
      "200+ integrations",
      "White-label PDF reports",
      "1-year data retention",
    ],
    cta: "Start free trial",
    ctaStyle: "bg-electric-gradient text-white hover:opacity-95 shadow-glow",
  },
  {
    name: "Enterprise",
    monthly: null,
    annual: null,
    desc: "For enterprise operations with multi-region, compliance, and custom requirements.",
    tint: "bg-peach",
    features: [
      "Unlimited seats",
      "Unlimited everything",
      "SSO (SAML 2.0) & SCIM",
      "Custom workflow SLAs",
      "Dedicated Customer Success Manager",
      "SOC 2 Type II + ISO 27001",
      "99.99% uptime SLA",
      "7-year data retention",
      "Custom API rate limits",
      "On-premise deployment option",
    ],
    cta: "Talk to sales",
    ctaStyle: "border border-navy text-navy hover:bg-navy hover:text-white",
  },
];

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Yes — all Growth and Business plans include a 14-day free trial with no credit card required. You get full access to all features during the trial.",
  },
  {
    q: "How does per-seat pricing work?",
    a: "A seat is any user who actively logs into Title CRM. You can add or remove seats at any time and your bill adjusts pro-rata. Read-only viewer seats are free.",
  },
  {
    q: "Can I switch plans later?",
    a: "Absolutely. You can upgrade, downgrade, or move to an annual contract at any point. Upgrades take effect immediately; downgrades at the next billing cycle.",
  },
  {
    q: "Do you offer pricing in AUD?",
    a: "Yes. We bill in USD and AUD. Australian customers can pay in AUD with local pricing at the current exchange rate, invoiced in AUD.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Credit card (Visa, Mastercard, Amex), ACH bank transfer, and invoice-based billing for annual Enterprise contracts.",
  },
  {
    q: "Is there a setup fee?",
    a: "Never. No setup fees, no onboarding fees, no hidden charges. Enterprise customers get a complimentary onboarding sprint with our CS team.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "You can export all your data at any time. After cancellation, data is available for 30 days for export before being permanently deleted.",
  },
  {
    q: "Do you offer nonprofit or startup discounts?",
    a: "Yes — we offer 30% off for registered nonprofits and qualifying early-stage startups. Contact sales@titlecrm.com with your details.",
  },
];

const addons = [
  { name: "Additional seats", price: "From $39/seat/mo", desc: "Add seats above your plan limit" },
  { name: "White-label", price: "$299/mo", desc: "Remove Title CRM branding, use your own domain" },
  { name: "Dedicated infrastructure", price: "Custom", desc: "Isolated cloud environment for compliance requirements" },
  { name: "Onboarding sprint", price: "$1,999 one-time", desc: "4-week guided migration and setup with a dedicated specialist" },
];

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Title CRM" },
      { name: "description", content: "Simple, transparent per-seat pricing for Title CRM. Growth at $49, Business at $129, Enterprise custom. 14-day free trial." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap" },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <main className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-36 pb-28 text-white">
        <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/70 mb-6">
            <span className="size-1.5 rounded-full bg-electric animate-pulse" />
            Simple, Transparent Pricing
          </div>
          <h1 className="font-serif-display text-5xl md:text-7xl tracking-tight max-w-3xl mx-auto">
            Pricing that<br />
            <span className="italic">scales with you.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-xl mx-auto">
            Per-seat pricing in USD and AUD. Annual contracts save 20%. No setup fees. No surprises.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-2 py-1.5">
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${!annual ? "bg-white text-navy" : "text-white/60 hover:text-white"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${annual ? "bg-white text-navy" : "text-white/60 hover:text-white"}`}
            >
              Annual <span className="text-electric font-semibold">−20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={
                  "relative rounded-[2rem] border transition-all " +
                  (t.featured
                    ? "bg-navy text-white border-transparent shadow-card md:scale-[1.04]"
                    : `${t.tint} border-border/50`)
                }
              >
                {t.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-electric-gradient text-white px-5 py-1 text-xs font-medium shadow-glow">
                    Most popular
                  </div>
                )}
                <div className="p-8">
                  <div className={`text-xs font-medium uppercase tracking-widest ${t.featured ? "text-white/60" : "text-electric"}`}>
                    {t.name}
                  </div>
                  <div className="mt-4 flex items-baseline gap-1">
                    {t.monthly ? (
                      <>
                        <span className={`font-serif-display text-6xl ${t.featured ? "text-white" : "text-navy"}`}>
                          ${annual ? t.annual : t.monthly}
                        </span>
                        <span className={`text-sm ${t.featured ? "text-white/50" : "text-foreground/50"}`}>/seat/mo</span>
                      </>
                    ) : (
                      <span className={`font-serif-display text-5xl ${t.featured ? "text-white" : "text-navy"}`}>Custom</span>
                    )}
                  </div>
                  {t.monthly && annual && (
                    <div className={`mt-1 text-xs ${t.featured ? "text-white/40" : "text-foreground/45"}`}>
                      Billed annually · ${t.monthly}/mo billed monthly
                    </div>
                  )}
                  <p className={`mt-4 text-sm leading-relaxed ${t.featured ? "text-white/60" : "text-foreground/65"}`}>{t.desc}</p>

                  <a
                    href="/#demo"
                    className={`mt-6 block w-full text-center rounded-xl px-5 py-3 text-sm font-medium transition ${t.ctaStyle}`}
                  >
                    {t.cta}
                  </a>

                  <div className={`mt-8 border-t ${t.featured ? "border-white/10" : "border-border/40"} pt-7 space-y-3`}>
                    {t.features.map((f) => (
                      <div key={f} className={`flex items-start gap-2.5 text-sm ${t.featured ? "text-white/75" : "text-foreground/70"}`}>
                        <span className={`mt-0.5 size-4 rounded-full grid place-items-center text-xs flex-shrink-0 ${t.featured ? "bg-white/10 text-white" : "bg-navy/10 text-navy"}`}>
                          ✓
                        </span>
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Add-ons</div>
            <h2 className="mt-3 font-serif-display text-4xl text-navy">Extend your plan.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {addons.map((a) => (
              <div key={a.name} className="bg-white rounded-[2rem] border border-border p-7">
                <div className="font-serif-display text-xl text-navy">{a.name}</div>
                <div className="mt-2 text-electric font-medium text-sm">{a.price}</div>
                <p className="mt-3 text-sm text-foreground/60">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center mb-14">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">FAQ</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              Questions? <span className="italic">We've got answers.</span>
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-cream rounded-2xl border border-border overflow-hidden">
                <summary className="px-6 py-5 font-medium text-navy cursor-pointer flex items-center justify-between text-sm list-none select-none">
                  {f.q}
                  <span className="size-5 rounded-full bg-navy/10 grid place-items-center text-xs group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
                </summary>
                <div className="px-6 pb-5 text-sm text-foreground/65 leading-relaxed border-t border-border/50 pt-4">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="bg-navy-deep py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-[2.5rem] bg-gradient-to-br from-navy to-navy-deep border border-white/10 p-12 grid md:grid-cols-2 gap-10 items-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 size-64 rounded-full bg-electric/10 blur-3xl" />
            <div className="relative">
              <div className="text-sm font-medium text-electric uppercase tracking-widest">Enterprise</div>
              <h2 className="mt-4 font-serif-display text-4xl text-white">
                Need a custom deal?<br /><span className="italic">Let's talk.</span>
              </h2>
              <p className="mt-5 text-white/60 text-sm leading-relaxed">
                Volume discounts, custom contracts, multi-region deployment, dedicated infrastructure,
                and white-glove onboarding — all negotiable for Enterprise customers.
              </p>
            </div>
            <div className="relative space-y-3">
              {[
                "Dedicated account executive",
                "Custom SLA and support terms",
                "Procurement-friendly MSA",
                "Pilot program available",
              ].map((i) => (
                <div key={i} className="glass-dark rounded-xl px-5 py-3 text-sm text-white/70 flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-electric flex-shrink-0" />
                  {i}
                </div>
              ))}
              <a href="mailto:sales@titlecrm.com" className="block w-full text-center rounded-xl bg-electric-gradient px-5 py-3 text-sm font-medium text-white hover:opacity-95 transition mt-5 shadow-glow">
                Contact enterprise sales
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
