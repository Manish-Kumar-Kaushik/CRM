import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const features = [
  {
    icon: "⚡",
    title: "Pipeline Management",
    desc: "Visual Kanban and list views for every stage of your title order pipeline. Drag, assign, and close deals faster.",
    tint: "bg-mint",
    detail: ["Customizable pipeline stages", "Bulk order actions", "Priority flags & SLA timers", "Order value forecasting"],
  },
  {
    icon: "🔁",
    title: "Workflow Automation",
    desc: "Build no-code automation flows that route orders, trigger notifications, and update records automatically.",
    tint: "bg-peach",
    detail: ["Visual drag-and-drop builder", "Conditional branch logic", "Approval workflows", "Audit trail on every run"],
  },
  {
    icon: "📊",
    title: "Revenue Intelligence",
    desc: "Real-time dashboards tracking pipeline health, deal velocity, territory performance, and customer lifetime value.",
    tint: "bg-butter",
    detail: ["Live pipeline forecasts", "Cohort retention analysis", "AR aging reports", "Revenue by territory"],
  },
  {
    icon: "👥",
    title: "Customer 360",
    desc: "Unified customer profiles with order history, communication logs, contracts, and lifetime value in one view.",
    tint: "bg-sky-soft",
    detail: ["Full interaction timeline", "Contract & document vault", "Multi-location support", "Risk scoring"],
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    desc: "Native iOS and Android apps with full offline mode — built for field reps, warehouse teams, and executives.",
    tint: "bg-blush",
    detail: ["Offline-first architecture", "Push notifications", "Voice-to-note logging", "Biometric login"],
  },
  {
    icon: "🛡️",
    title: "Security & Compliance",
    desc: "Enterprise-grade security with SOC 2 Type II, ISO 27001, SSO, SCIM provisioning, and row-level data access.",
    tint: "bg-cream",
    detail: ["SSO & SAML 2.0", "SCIM user provisioning", "Row-level security", "99.99% uptime SLA"],
  },
];

const stats = [
  { v: "42%", l: "Average revenue lift" },
  { v: "68%", l: "Reduction in order cycle time" },
  { v: "12k+", l: "Teams onboarded" },
  { v: "99.99%", l: "Platform uptime" },
];

export const Route = createFileRoute("/platform")({
  head: () => ({
    meta: [
      { title: "Platform — Title CRM" },
      { name: "description", content: "The complete Title CRM platform — pipeline management, automation, BI, customer 360, mobile apps, and enterprise security." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap" },
    ],
  }),
  component: PlatformPage,
});

function PlatformPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-36 pb-28 text-white">
        <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/70 mb-6">
              <span className="size-1.5 rounded-full bg-electric animate-pulse" />
              Platform Overview
            </div>
            <h1 className="font-serif-display text-5xl md:text-7xl tracking-tight">
              Every tool your<br />
              <span className="italic">title team needs.</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
              Title CRM is a unified operating platform — not a patchwork of apps.
              Pipeline, automation, analytics, customer management, and compliance in one enterprise system.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="/platform#features" className="rounded-md bg-electric-gradient px-6 py-3 text-sm font-medium text-white hover:opacity-95 transition shadow-glow">
                Explore features
              </a>
              <a href="/#demo" className="rounded-md bg-white/5 border border-white/15 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition">
                Book a demo →
              </a>
            </div>
          </div>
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

      {/* Features grid */}
      <section id="features" className="bg-background py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Capabilities</div>
            <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
              Built for every<br /><span className="italic">part of the operation.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className={`${f.tint} rounded-[2rem] p-8 border border-border/50 group hover:-translate-y-1 transition-all duration-300`}>
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-serif-display text-2xl text-navy">{f.title}</h3>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{f.desc}</p>
                <ul className="mt-6 space-y-2">
                  {f.detail.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm text-foreground/65">
                      <span className="size-1.5 rounded-full bg-electric flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture section */}
      <section className="bg-navy-deep py-28">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Architecture</div>
            <h2 className="mt-4 font-serif-display text-5xl text-white">
              One data layer,<br /><span className="italic">infinite workflows.</span>
            </h2>
            <p className="mt-5 text-white/60 leading-relaxed">
              Every order, customer, and event flows through a single real-time data layer.
              No syncing, no duplicates, no waiting for overnight batch jobs. Your teams
              always see the same truth — updated the moment anything changes.
            </p>
            <div className="mt-10 space-y-4">
              {[
                { l: "Real-time sync", d: "Changes propagate in under 200ms across all connected users and systems." },
                { l: "Event-driven architecture", d: "Every action triggers downstream automations, hooks, and integrations instantly." },
                { l: "Multi-region deployment", d: "US East, US West, and AU Sydney with automated failover and geo-routing." },
              ].map((i) => (
                <div key={i.l} className="glass-dark rounded-2xl p-5">
                  <div className="font-medium text-white text-sm">{i.l}</div>
                  <div className="mt-1 text-xs text-white/50">{i.d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { l: "Orders processed/day", v: "1.2M+" },
              { l: "API calls/month", v: "18B+" },
              { l: "Data retention", v: "7 years" },
              { l: "P99 latency", v: "<120ms" },
            ].map((s) => (
              <div key={s.l} className="glass-dark rounded-3xl p-7 text-center">
                <div className="font-serif-display text-4xl text-white">{s.v}</div>
                <div className="mt-2 text-xs text-white/50">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-butter py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif-display text-5xl text-navy">Ready to see it<br /><span className="italic inline-block pr-1">on your data?</span></h2>
          <p className="mt-5 text-foreground/65">Get a personalized 30-minute walkthrough with your pipeline and industry built in.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/#demo" className="rounded-md bg-navy px-8 py-3.5 text-sm font-medium text-white hover:bg-navy-deep transition">
              Book a demo
            </a>
            <a href="/pricing" className="rounded-md border border-border bg-white px-8 py-3.5 text-sm font-medium text-navy hover:bg-cream transition">
              View pricing
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
