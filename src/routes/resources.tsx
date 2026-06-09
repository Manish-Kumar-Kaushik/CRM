import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const guides = [
  {
    tag: "Getting Started",
    title: "Set up your first Title CRM pipeline in 15 minutes",
    desc: "A step-by-step walkthrough for importing your data, configuring stages, and inviting your team.",
    tint: "bg-mint",
    time: "15 min read",
  },
  {
    tag: "Automation",
    title: "The complete guide to workflow automation in Title CRM",
    desc: "Learn how to build no-code automations that route orders, send notifications, and trigger integrations.",
    tint: "bg-peach",
    time: "22 min read",
  },
  {
    tag: "Analytics",
    title: "Building your first revenue intelligence dashboard",
    desc: "Configure pipeline-weighted forecasts, cohort analysis, and territory performance reports.",
    tint: "bg-sky-soft",
    time: "18 min read",
  },
  {
    tag: "Integrations",
    title: "Connecting Title CRM to NetSuite: a full sync guide",
    desc: "Bidirectional sync of orders, customers, and invoices between Title CRM and Oracle NetSuite.",
    tint: "bg-butter",
    time: "12 min read",
  },
  {
    tag: "Migration",
    title: "Migrating from Salesforce to Title CRM: zero downtime",
    desc: "Export, clean, and import your Salesforce data with field mapping, deduplication, and validation.",
    tint: "bg-blush",
    time: "30 min read",
  },
  {
    tag: "Security",
    title: "Row-level security and territory access controls",
    desc: "Configure data permissions so each rep only sees the accounts and orders they own.",
    tint: "bg-cream",
    time: "10 min read",
  },
];

const caseStudies = [
  {
    company: "Keystone Title Services",
    industry: "Title & Escrow",
    result: "Cut average close time from 22 to 10 days",
    quote: "We eliminated three separate tools and three manual handoff steps. The ROI paid back in 6 weeks.",
    tint: "bg-mint",
  },
  {
    company: "Pacific Distribution Co.",
    industry: "Distribution & Wholesale",
    result: "+42% revenue in 90 days",
    quote: "Our reps finally have real-time inventory data when they're quoting. No more embarrassing backorder calls.",
    tint: "bg-peach",
  },
  {
    company: "Meridian Logistics AU",
    industry: "Logistics & 3PL",
    result: "47% fewer inbound status calls",
    quote: "Automated shipment updates to customers reduced our support queue by almost half.",
    tint: "bg-sky-soft",
  },
];

const videos = [
  { title: "Platform overview — 5 min tour", duration: "5:12", tag: "Product Tour" },
  { title: "Live demo: title order pipeline", duration: "18:40", tag: "Demo" },
  { title: "Automation deep-dive", duration: "24:15", tag: "Tutorial" },
  { title: "Analytics and BI walkthrough", duration: "20:05", tag: "Tutorial" },
];

const docLinks = [
  { l: "Quick-start guide", href: "#" },
  { l: "API Reference", href: "#" },
  { l: "Webhook events catalog", href: "#" },
  { l: "Integration library", href: "#" },
  { l: "Data model overview", href: "#" },
  { l: "Security & compliance docs", href: "#" },
  { l: "Uptime status page", href: "#" },
  { l: "Changelog", href: "#" },
];

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Title CRM" },
      { name: "description", content: "Guides, case studies, videos, and documentation to get the most out of Title CRM." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap" },
    ],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-36 pb-28 text-white">
        <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/70 mb-6">
            <span className="size-1.5 rounded-full bg-electric animate-pulse" />
            Resources
          </div>
          <h1 className="font-serif-display text-5xl md:text-7xl tracking-tight max-w-4xl mx-auto">
            Everything you need<br />
            <span className="italic">to get up and running.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto">
            Guides, video walkthroughs, case studies, and full API documentation — all in one place.
          </p>
        </div>
      </section>

      {/* Quick links */}
      <section className="bg-navy border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap gap-2 justify-center">
          {["Guides", "Case Studies", "Videos", "Docs", "API", "Changelog"].map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`}
              className="rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-sm text-white/70 hover:text-white hover:bg-white/10 transition">
              {l}
            </a>
          ))}
        </div>
      </section>

      {/* Guides */}
      <section id="guides" className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Guides</div>
            <h2 className="mt-3 font-serif-display text-4xl text-navy">Learn the platform.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {guides.map((g) => (
              <a key={g.title} href="#" className={`${g.tint} rounded-[2rem] p-7 border border-border/50 block group hover:-translate-y-1 transition-all duration-300`}>
                <div className="text-xs font-medium text-electric uppercase tracking-wider">{g.tag}</div>
                <h3 className="mt-3 font-serif-display text-xl text-navy leading-tight group-hover:text-electric transition">{g.title}</h3>
                <p className="mt-3 text-sm text-foreground/65 leading-relaxed">{g.desc}</p>
                <div className="mt-5 text-xs text-foreground/45">{g.time}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Case Studies</div>
            <h2 className="mt-3 font-serif-display text-4xl text-navy">Real results.<br /><span className="italic">Real teams.</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((c) => (
              <div key={c.company} className={`${c.tint} rounded-[2rem] p-8 border border-border/50`}>
                <div className="text-xs font-medium text-electric uppercase tracking-wider">{c.industry}</div>
                <div className="mt-4 font-serif-display text-2xl text-navy">{c.company}</div>
                <div className="mt-3 text-lg font-medium text-navy/80">{c.result}</div>
                <p className="mt-4 text-sm text-foreground/65 italic">"{c.quote}"</p>
                <a href="#" className="mt-6 inline-flex text-sm text-electric font-medium hover:underline">
                  Read case study →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      <section id="videos" className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Videos</div>
            <h2 className="mt-3 font-serif-display text-4xl text-navy">Watch and learn.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {videos.map((v) => (
              <a key={v.title} href="#" className="group block">
                <div className="bg-navy rounded-[1.5rem] aspect-video flex items-center justify-center relative overflow-hidden border border-white/10">
                  <div className="size-14 rounded-full bg-electric/20 border border-electric/30 grid place-items-center group-hover:scale-110 transition-transform">
                    <div className="size-0 border-l-[18px] border-l-white border-y-[11px] border-y-transparent ml-1" />
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/40 rounded-lg px-2 py-1 text-xs text-white/80">{v.duration}</div>
                </div>
                <div className="mt-3">
                  <div className="text-xs text-electric font-medium">{v.tag}</div>
                  <div className="mt-1 text-sm text-navy font-medium leading-tight group-hover:text-electric transition">{v.title}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Docs */}
      <section id="docs" className="bg-butter py-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Documentation</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              Full docs,<br /><span className="italic">always up to date.</span>
            </h2>
            <p className="mt-5 text-foreground/65 leading-relaxed">
              Every feature, API endpoint, webhook event, and integration option is documented
              with code examples, field references, and real-world use cases.
            </p>
            <div className="mt-8 flex gap-3">
              <a href="https://docs.titlecrm.com" className="rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-navy-deep transition">
                Open docs →
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {docLinks.map((d) => (
              <a key={d.l} href={d.href} className="bg-white rounded-2xl px-5 py-4 text-sm text-navy font-medium border border-border hover:border-electric hover:text-electric transition flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-electric" />
                {d.l}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-navy-deep py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="font-serif-display text-4xl text-white">Stay in the loop.</h2>
          <p className="mt-4 text-white/60">Product updates, new guides, and industry insights — delivered monthly.</p>
          <div className="mt-8 flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@company.com"
              className="flex-1 rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-electric/50"
            />
            <button className="rounded-xl bg-electric-gradient px-5 py-3 text-sm font-medium text-white hover:opacity-90 transition">
              Subscribe
            </button>
          </div>
          <p className="mt-3 text-xs text-white/30">No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
