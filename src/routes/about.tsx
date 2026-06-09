import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const values = [
  {
    icon: "🎯",
    title: "Customer Obsession",
    desc: "Every feature we ship starts with a real customer problem. We talk to title teams, distributors, and ops leads every week — and build only what moves the needle for them.",
    tint: "bg-mint",
  },
  {
    icon: "⚡",
    title: "Speed with Substance",
    desc: "We move fast, but we don't ship junk. Every release goes through rigorous QA, real-world testing, and customer validation before it reaches production.",
    tint: "bg-peach",
  },
  {
    icon: "🔒",
    title: "Trust by Default",
    desc: "Security and compliance are not afterthoughts. SOC 2 Type II, ISO 27001, GDPR and CCPA are baked into our architecture from day one.",
    tint: "bg-sky-soft",
  },
  {
    icon: "🌏",
    title: "Built for Both Hemispheres",
    desc: "With teams in the US and Australia, we understand the operational, regulatory, and cultural nuances of running an order-driven business on both sides of the world.",
    tint: "bg-butter",
  },
  {
    icon: "🤝",
    title: "Long-Term Partnerships",
    desc: "We don't sell and disappear. Our Customer Success team works alongside you post-onboarding — tracking outcomes, solving blockers, and evolving with your business.",
    tint: "bg-blush",
  },
  {
    icon: "📐",
    title: "Opinionated Simplicity",
    desc: "We make hard product decisions so you don't have to. Title CRM is opinionated by design — giving you a clear, fast path from raw pipeline to closed revenue.",
    tint: "bg-cream",
  },
];

const team = [
  {
    name: "Alexandra Chen",
    role: "CEO & Co-founder",
    bio: "Former VP Operations at Pacific Distribution. Built Title CRM after spending 8 years watching great teams fail because of bad software.",
    initials: "AC",
    color: "bg-mint",
  },
  {
    name: "James Whitfield",
    role: "CTO & Co-founder",
    bio: "Previously Staff Engineer at Salesforce and Oracle. Obsessed with real-time data architecture and making enterprise software feel effortless.",
    initials: "JW",
    color: "bg-peach",
  },
  {
    name: "Priya Mehta",
    role: "Chief Product Officer",
    bio: "10 years in B2B SaaS product. Joined from NetSuite where she led the order management suite used by 30,000+ businesses globally.",
    initials: "PM",
    color: "bg-sky-soft",
  },
  {
    name: "Marcus Torres",
    role: "VP Customer Success",
    bio: "Former operations director at a 3PL with 400 staff. Now leads the team that ensures every Title CRM customer hits their ROI targets.",
    initials: "MT",
    color: "bg-butter",
  },
  {
    name: "Sarah Kim",
    role: "VP Engineering",
    bio: "Built distributed systems at AWS before joining Title CRM. Architects the real-time sync engine that processes 1.2M orders per day.",
    initials: "SK",
    color: "bg-blush",
  },
  {
    name: "Daniel Okafor",
    role: "Head of Compliance",
    bio: "Former GRC lead at a Fortune 500. Owns our SOC 2, ISO 27001, and GDPR programs. Makes sure every enterprise customer can say yes to us.",
    initials: "DO",
    color: "bg-cream",
  },
];

const milestones = [
  { year: "2019", event: "Founded in Sydney, AU. First 3 customers onboarded within 60 days." },
  { year: "2020", event: "Launched US operations. Expanded to title & escrow vertical." },
  { year: "2021", event: "Series A — $12M raised. Reached 1,000 teams onboarded." },
  { year: "2022", event: "SOC 2 Type II certified. Launched mobile apps for iOS & Android." },
  { year: "2023", event: "Series B — $38M raised. Crossed $10M ARR. 6,000+ teams." },
  { year: "2024", event: "Launched Revenue Intelligence and 200+ native integrations." },
  { year: "2025", event: "12,000+ teams. Expanded to ISO 27001 and launched Enterprise tier." },
];

const stats = [
  { v: "2019", l: "Year founded" },
  { v: "12k+", l: "Teams onboarded" },
  { v: "$50M+", l: "Total raised" },
  { v: "180+", l: "Team members" },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Title CRM" },
      {
        name: "description",
        content:
          "Learn about Title CRM — our mission, founding story, team, and the values that drive us to build the best operating platform for order-driven revenue teams.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-36 pb-28 text-white">
        <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/70 mb-6">
            <span className="size-1.5 rounded-full bg-electric animate-pulse" />
            Our Story
          </div>
          <h1 className="font-serif-display text-5xl md:text-7xl tracking-tight max-w-4xl mx-auto">
            Built by operators,
            <br />
            <span className="italic">for operators.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Title CRM was born out of frustration — watching world-class operations teams
            struggle with disconnected tools, manual handoffs, and CRMs that were never
            designed for order-driven businesses.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-navy">
        <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-serif-display text-4xl text-white">{s.v}</div>
              <div className="mt-1 text-sm text-white/55">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="bg-background py-28">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Our Mission</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              Replace the patchwork.<br />
              <span className="italic">Unify the operation.</span>
            </h2>
            <p className="mt-5 text-foreground/65 leading-relaxed">
              Most order-driven businesses run on 5–12 disconnected tools — a legacy CRM,
              a spreadsheet for pipeline, a separate system for fulfillment, and another for
              invoicing. The result is data silos, manual work, and missed revenue.
            </p>
            <p className="mt-4 text-foreground/65 leading-relaxed">
              Title CRM replaces all of it with a single, real-time operating platform
              purpose-built for title & escrow companies, distributors, manufacturers,
              and logistics businesses. One source of truth. Zero compromise.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { l: "Orders processed daily", v: "1.2M+" },
              { l: "Average revenue lift", v: "42%" },
              { l: "Reduction in cycle time", v: "68%" },
              { l: "Customer satisfaction", v: "4.9★" },
            ].map((s) => (
              <div key={s.l} className="bg-cream rounded-3xl p-7 text-center border border-border/50">
                <div className="font-serif-display text-4xl text-navy">{s.v}</div>
                <div className="mt-2 text-xs text-foreground/55">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-navy-deep py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Our Journey</div>
            <h2 className="mt-4 font-serif-display text-5xl text-white">
              From a Sydney garage<br />
              <span className="italic">to 12,000 teams.</span>
            </h2>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-[72px] top-0 bottom-0 w-px bg-white/10" />
            <div className="space-y-8">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-6 items-start">
                  <div className="w-16 text-right flex-shrink-0">
                    <span className="font-serif-display text-lg text-electric">{m.year}</span>
                  </div>
                  <div className="relative flex-shrink-0 mt-1.5">
                    <div className="size-3 rounded-full bg-electric ring-4 ring-navy-deep" />
                  </div>
                  <div className="glass-dark rounded-2xl px-6 py-4 flex-1">
                    <p className="text-sm text-white/70 leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">What We Stand For</div>
            <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
              Principles we<br />
              <span className="italic">never compromise on.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className={`${v.tint} rounded-[2rem] p-8 border border-border/50 hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-serif-display text-2xl text-navy">{v.title}</h3>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-cream py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Leadership</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              The team behind<br />
              <span className="italic">the platform.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((t) => (
              <div key={t.name} className="bg-white rounded-[2rem] border border-border p-8 hover:-translate-y-1 transition-all duration-300">
                <div className={`${t.color} size-14 rounded-2xl flex items-center justify-center font-serif-display text-xl text-navy mb-5`}>
                  {t.initials}
                </div>
                <div className="font-serif-display text-xl text-navy">{t.name}</div>
                <div className="text-xs font-medium text-electric uppercase tracking-wider mt-1">{t.role}</div>
                <p className="mt-4 text-sm text-foreground/65 leading-relaxed">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investors / Backed by */}
      <section className="bg-navy-deep py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-8">
            Backed by world-class investors
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-white/40 text-base font-semibold">
            {["SEQUOIA", "ACCEL", "TIGER GLOBAL", "BESSEMER", "Y COMBINATOR"].map((i) => (
              <span key={i} className="tracking-widest hover:text-white/70 transition">{i}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-mint py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif-display text-5xl text-navy">
            Come build with us.<br />
            <span className="italic">We're hiring.</span>
          </h2>
          <p className="mt-5 text-foreground/65">
            We're a team of operators, engineers, and designers who care deeply about
            making software that actually works for real businesses.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/#demo"
              className="rounded-md bg-navy px-8 py-3.5 text-sm font-medium text-white hover:bg-navy-deep transition"
            >
              Book a demo
            </a>
            <a
              href="mailto:careers@titlecrm.com"
              className="rounded-md border border-border bg-white px-8 py-3.5 text-sm font-medium text-navy hover:bg-cream transition"
            >
              View open roles →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
