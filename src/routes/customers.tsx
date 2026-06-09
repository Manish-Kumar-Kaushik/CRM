import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const caseStudies = [
  {
    company: "Keystone Title Services",
    industry: "Title & Escrow",
    location: "Dallas, TX",
    size: "120 employees",
    tint: "bg-mint",
    logo: "KT",
    result: "Close time cut from 22 → 10 days",
    stats: [
      { v: "54%", l: "Faster close time" },
      { v: "99%", l: "Compliance accuracy" },
      { v: "0", l: "Missed deadlines" },
    ],
    quote:
      "We eliminated three separate tools and three manual handoff steps. The ROI paid back in 6 weeks. Our ops team went from firefighting to proactively managing the pipeline.",
    author: "Sarah K.",
    role: "Operations Director",
  },
  {
    company: "Pacific Distribution Co.",
    industry: "Distribution & Wholesale",
    location: "Los Angeles, CA",
    size: "340 employees",
    tint: "bg-peach",
    logo: "PD",
    result: "+42% revenue in first 90 days",
    stats: [
      { v: "42%", l: "Revenue lift" },
      { v: "68%", l: "Faster order cycle" },
      { v: "98.7%", l: "Fulfillment accuracy" },
    ],
    quote:
      "Our reps finally have real-time inventory data when they're quoting. No more embarrassing backorder calls. We went from losing deals to winning them — and the dashboards show exactly why.",
    author: "Marcus T.",
    role: "VP Sales",
  },
  {
    company: "Meridian Logistics AU",
    industry: "Logistics & 3PL",
    location: "Sydney, AU",
    size: "400 employees",
    tint: "bg-sky-soft",
    logo: "ML",
    result: "47% fewer inbound support calls",
    stats: [
      { v: "47%", l: "Fewer status calls" },
      { v: "2.1×", l: "Carrier utilization" },
      { v: "99.2%", l: "POD capture rate" },
    ],
    quote:
      "Automated shipment updates to customers reduced our support queue by almost half. Onboarding 200 users in a week — the mobile app is genuinely better than our old desktop software.",
    author: "Priya M.",
    role: "COO",
  },
  {
    company: "Atlas Manufacturing",
    industry: "Manufacturing",
    location: "Chicago, IL",
    size: "280 employees",
    tint: "bg-butter",
    logo: "AM",
    result: "3.2× faster quote turnaround",
    stats: [
      { v: "3.2×", l: "Faster quotes" },
      { v: "91%", l: "On-time delivery" },
      { v: "0", l: "Over-promised orders" },
    ],
    quote:
      "Connecting sales directly to production scheduling was a game changer. Our reps now promise delivery dates with confidence because they can actually see live capacity data in real time.",
    author: "Daniel R.",
    role: "Head of Operations",
  },
  {
    company: "Bluerock Title Group",
    industry: "Title & Escrow",
    location: "Phoenix, AZ",
    size: "85 employees",
    tint: "bg-blush",
    logo: "BT",
    result: "Replaced 4 tools with 1 platform",
    stats: [
      { v: "4→1", l: "Tools consolidated" },
      { v: "31%", l: "Cost reduction" },
      { v: "6 wks", l: "Payback period" },
    ],
    quote:
      "We were running on a CRM, a spreadsheet, a document tool, and a compliance tracker. Title CRM replaced all four. The team adopted it in days — not months.",
    author: "Jennifer L.",
    role: "CEO",
  },
  {
    company: "Harbour Wholesale",
    industry: "Distribution & Wholesale",
    location: "Melbourne, AU",
    size: "210 employees",
    tint: "bg-cream",
    logo: "HW",
    result: "Scaled from 3 to 9 territories",
    stats: [
      { v: "3→9", l: "Territories managed" },
      { v: "60%", l: "Less admin per rep" },
      { v: "22%", l: "Upsell rate" },
    ],
    quote:
      "Title CRM gave us the infrastructure to scale without hiring. Our territory managers have full visibility across their accounts, and our exec team has live revenue forecasts every morning.",
    author: "Tom W.",
    role: "Managing Director",
  },
];

const testimonials = [
  {
    quote: "Switching to Title CRM was the best operational decision we made in 2024. Period.",
    name: "Rachel B.",
    role: "VP Operations · NorthWind Co.",
    tint: "bg-mint",
  },
  {
    quote: "The automation builder alone saved us 15 hours of manual work per week. Our ops team finally has time to think.",
    name: "Chris V.",
    role: "Operations Manager · Frontier Logistics",
    tint: "bg-peach",
  },
  {
    quote: "The mobile app is the best B2B SaaS app I've ever used. My field reps actually love it.",
    name: "Amy S.",
    role: "National Sales Director · Coastline Distribution",
    tint: "bg-sky-soft",
  },
  {
    quote: "We passed our SOC 2 audit on the first try because Title CRM had all the controls already built in.",
    name: "Kevin L.",
    role: "CTO · Redwood Title Services",
    tint: "bg-butter",
  },
  {
    quote: "Our Customer Success Manager is incredible. It doesn't feel like vendor support — it feels like a team member.",
    name: "Nina P.",
    role: "CEO · Summit Wholesale AU",
    tint: "bg-blush",
  },
  {
    quote: "Real-time dashboards changed how our board thinks about the business. We now have data we trust.",
    name: "Frank M.",
    role: "CFO · Apex Manufacturing",
    tint: "bg-cream",
  },
];

const logos = [
  "NORTHWIND", "PACIFIC CO.", "MERIDIAN", "ATLAS", "BLUEROCK",
  "HARBOUR", "KEYSTONE", "FRONTIER", "COASTLINE", "REDWOOD",
  "SUMMIT", "APEX", "VANTAGE", "CROWN TITLE", "STERLING",
];

const industries = [
  { name: "Title & Escrow", count: "3,400+", icon: "🏠", tint: "bg-mint" },
  { name: "Distribution", count: "4,200+", icon: "📦", tint: "bg-peach" },
  { name: "Manufacturing", count: "2,100+", icon: "🏭", tint: "bg-sky-soft" },
  { name: "Logistics & 3PL", count: "1,800+", icon: "🚚", tint: "bg-butter" },
  { name: "Wholesale", count: "800+", icon: "🏪", tint: "bg-blush" },
  { name: "Other", count: "700+", icon: "⚡", tint: "bg-cream" },
];

export const Route = createFileRoute("/customers")({
  head: () => ({
    meta: [
      { title: "Customers — Title CRM" },
      {
        name: "description",
        content:
          "See how 12,000+ order-driven teams use Title CRM to close faster, serve better, and grow revenue. Real stories, real results.",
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
  component: CustomersPage,
});

function CustomersPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-36 pb-28 text-white">
        <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/70 mb-6">
            <span className="size-1.5 rounded-full bg-electric animate-pulse" />
            12,000+ Teams
          </div>
          <h1 className="font-serif-display text-5xl md:text-7xl tracking-tight max-w-4xl mx-auto">
            Real teams.
            <br />
            <span className="italic">Real results.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            From 10-person title companies to 400-person logistics operations —
            see how order-driven teams use Title CRM to close faster, serve better,
            and grow revenue.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#case-studies"
              className="rounded-md bg-electric-gradient px-6 py-3 text-sm font-medium text-white hover:opacity-95 transition shadow-glow"
            >
              Read case studies
            </a>
            <a
              href="/#demo"
              className="rounded-md bg-white/5 border border-white/15 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
            >
              Book a demo →
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-navy">
        <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { v: "12,000+", l: "Teams onboarded" },
            { v: "42%", l: "Avg revenue lift" },
            { v: "68%", l: "Faster order cycles" },
            { v: "4.9★", l: "Average rating" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-serif-display text-4xl text-white">{s.v}</div>
              <div className="mt-1 text-sm text-white/55">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Logo wall */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-foreground/40 mb-8">
            Trusted by operations teams across the US and Australia
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-foreground/35 text-sm font-semibold">
            {logos.map((l) => (
              <span key={l} className="tracking-widest hover:text-foreground/60 transition">
                {l}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Industries</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              Every order-driven
              <br />
              <span className="italic">business, covered.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((i) => (
              <div key={i.name} className={`${i.tint} rounded-[2rem] p-6 text-center border border-border/50 hover:-translate-y-1 transition-all duration-300`}>
                <div className="text-3xl mb-3">{i.icon}</div>
                <div className="font-serif-display text-2xl text-navy">{i.count}</div>
                <div className="mt-2 text-xs font-medium text-navy/65 leading-tight">{i.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="bg-cream py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Case Studies</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              Stories behind
              <br />
              <span className="italic">the numbers.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((c) => (
              <div key={c.company} className={`${c.tint} rounded-[2rem] p-8 border border-border/50 hover:-translate-y-1 transition-all duration-300`}>
                {/* Header */}
                <div className="flex items-start gap-4">
                  <div className="size-12 rounded-2xl bg-navy/10 flex items-center justify-center font-serif-display text-base text-navy flex-shrink-0">
                    {c.logo}
                  </div>
                  <div>
                    <div className="font-serif-display text-xl text-navy">{c.company}</div>
                    <div className="text-xs text-foreground/55 mt-0.5">{c.industry} · {c.location} · {c.size}</div>
                  </div>
                </div>

                {/* Result badge */}
                <div className="mt-5 inline-flex items-center gap-2 bg-navy/10 rounded-full px-4 py-1.5">
                  <span className="size-1.5 rounded-full bg-electric" />
                  <span className="text-xs font-medium text-navy">{c.result}</span>
                </div>

                {/* Stats */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {c.stats.map((s) => (
                    <div key={s.l} className="bg-white/50 rounded-2xl p-4 text-center border border-border/30">
                      <div className="font-serif-display text-2xl text-navy">{s.v}</div>
                      <div className="mt-1 text-xs text-foreground/55">{s.l}</div>
                    </div>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="mt-6 text-sm text-foreground/70 leading-relaxed italic border-l-2 border-navy/20 pl-4">
                  "{c.quote}"
                </blockquote>
                <div className="mt-4">
                  <div className="text-sm font-medium text-navy">{c.author}</div>
                  <div className="text-xs text-foreground/50 mt-0.5">{c.role}</div>
                </div>

                <a
                  href="/#demo"
                  className="mt-6 inline-flex rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-navy-deep transition"
                >
                  Read full story →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials wall */}
      <section className="bg-navy-deep py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">What Customers Say</div>
            <h2 className="mt-4 font-serif-display text-5xl text-white">
              Straight from
              <br />
              <span className="italic">the operators.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="glass-dark rounded-[2rem] p-8 hover:-translate-y-1 transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-electric text-sm">★</span>
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed italic">"{t.quote}"</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="text-white font-medium text-sm">{t.name}</div>
                  <div className="text-white/45 text-xs mt-1">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-mint py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif-display text-5xl text-navy">
            Join 12,000+ teams
            <br />
            <span className="italic">already winning.</span>
          </h2>
          <p className="mt-5 text-foreground/65">
            Get a personalised demo built around your industry, pipeline, and team size.
            See results in your first 30 days or we'll extend your trial — no questions asked.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/#demo"
              className="rounded-md bg-navy px-8 py-3.5 text-sm font-medium text-white hover:bg-navy-deep transition"
            >
              Book a demo
            </a>
            <a
              href="/pricing"
              className="rounded-md border border-border bg-white px-8 py-3.5 text-sm font-medium text-navy hover:bg-cream transition"
            >
              View pricing
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
