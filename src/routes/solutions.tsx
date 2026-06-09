import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const solutions = [
  {
    id: "title",
    tag: "Title & Escrow",
    headline: "Close every file, faster.",
    body: "Purpose-built pipelines for title orders, escrow coordination, and closing workflows. Track every file from open to disbursement with full compliance visibility.",
    tint: "bg-mint",
    kpis: [
      { v: "54%", l: "Faster order close time" },
      { v: "99%", l: "Compliance accuracy" },
      { v: "0", l: "Missed deadlines" },
    ],
    bullets: [
      "Automated title search coordination",
      "Curative workflow tracking",
      "HUD-1 and CD generation",
      "Lender portal integration",
      "E-signature via DocuSign & Adobe Sign",
    ],
  },
  {
    id: "distribution",
    tag: "Distribution & Wholesale",
    headline: "From quote to delivery, on autopilot.",
    body: "Manage complex B2B sales cycles, multi-location inventory, and high-volume order processing in a single platform designed for distributors.",
    tint: "bg-peach",
    kpis: [
      { v: "68%", l: "Reduction in order cycle time" },
      { v: "42%", l: "Revenue lift in 90 days" },
      { v: "98.7%", l: "Fulfillment accuracy" },
    ],
    bullets: [
      "Multi-warehouse inventory visibility",
      "Automated quote-to-order conversion",
      "Territory and rep management",
      "Customer-specific pricing rules",
      "EDI & ERP sync (NetSuite, SAP)",
    ],
  },
  {
    id: "manufacturing",
    tag: "Manufacturing",
    headline: "Sales and ops, perfectly aligned.",
    body: "Connect your sales pipeline directly to production scheduling. Give reps real-time stock and capacity data so they can promise delivery with confidence.",
    tint: "bg-sky-soft",
    kpis: [
      { v: "3.2×", l: "Faster quote turnaround" },
      { v: "91%", l: "On-time delivery rate" },
      { v: "0", l: "Over-promised orders" },
    ],
    bullets: [
      "Live production capacity visibility",
      "BOM and SKU complexity handling",
      "Contract and PO management",
      "Dealer and distributor portals",
      "Quality hold and rework tracking",
    ],
  },
  {
    id: "logistics",
    tag: "Logistics & 3PL",
    headline: "Every shipment, every status, live.",
    body: "Real-time shipment tracking, carrier management, and customer communication from pickup to proof of delivery — all inside Title CRM.",
    tint: "bg-butter",
    kpis: [
      { v: "47%", l: "Fewer customer status calls" },
      { v: "2.1×", l: "Carrier utilization" },
      { v: "99.2%", l: "POD capture rate" },
    ],
    bullets: [
      "Live carrier and shipment tracking",
      "Automated customer ETA updates",
      "Freight claims management",
      "Lane and rate analytics",
      "Customs and compliance docs",
    ],
  },
];

const testimonials = [
  {
    quote: "Title CRM cut our average file close time from 22 days to 10. The compliance dashboards alone are worth it.",
    name: "Sarah K.",
    role: "Operations Director",
    company: "Keystone Title Services",
  },
  {
    quote: "Finally a CRM that understands our order complexity. We replaced three systems with one.",
    name: "Marcus T.",
    role: "VP Sales",
    company: "Pacific Distribution Co.",
  },
  {
    quote: "Onboarded 200 users in a week. The mobile app is genuinely better than our desktop software was.",
    name: "Priya M.",
    role: "COO",
    company: "Meridian Logistics AU",
  },
];

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — Title CRM" },
      { name: "description", content: "Industry-specific CRM solutions for title & escrow, distribution, manufacturing, logistics, and enterprise operations." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap" },
    ],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-36 pb-48 text-white">
        <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/70 mb-6">
            <span className="size-1.5 rounded-full bg-electric animate-pulse" />
            Industry Solutions
          </div>
          <h1 className="font-serif-display text-5xl md:text-7xl tracking-tight max-w-4xl mx-auto">
            Built for your<br />
            <span className="italic">specific industry.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto">
            Not a generic CRM bolted onto your industry. Title CRM ships with pre-configured
            pipelines, workflows, and reports for title, distribution, manufacturing, and logistics.
          </p>
        </div>
      </section>

      {/* Solutions */}
      {solutions.map((s, i) => (
        <section key={s.id} id={s.id} className={`${i % 2 === 0 ? "bg-background" : "bg-cream"} py-24`}>
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div className={i % 2 !== 0 ? "order-2" : ""}>
              <div className="text-sm font-medium text-electric uppercase tracking-widest">{s.tag}</div>
              <h2 className="mt-4 font-serif-display text-5xl text-navy">
                <span className="italic">{s.headline}</span>
              </h2>
              <p className="mt-5 text-lg text-foreground/65 leading-relaxed">{s.body}</p>
              <ul className="mt-8 space-y-3">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm">
                    <span className="size-5 rounded-full bg-navy grid place-items-center text-white text-xs flex-shrink-0">✓</span>
                    <span className="text-foreground">{b}</span>
                  </li>
                ))}
              </ul>
              <a href="/#demo" className="mt-8 inline-flex rounded-md bg-navy px-6 py-3 text-sm font-medium text-white hover:bg-navy-deep transition">
                See {s.tag} demo →
              </a>
            </div>

            <div className={`grid grid-cols-1 gap-4 ${i % 2 !== 0 ? "order-1" : ""}`}>
              {s.kpis.map((k) => (
                <div key={k.l} className={`${s.tint} rounded-3xl p-8 border border-border/50`}>
                  <div className="font-serif-display text-5xl text-navy">{k.v}</div>
                  <div className="mt-2 text-sm text-foreground/65">{k.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Testimonials */}
      <section className="bg-navy-deep py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-14">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Customer stories</div>
            <h2 className="mt-4 font-serif-display text-5xl text-white">
              Teams that <span className="italic">made the switch.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="glass-dark rounded-[2rem] p-8">
                <div className="text-white/80 text-sm leading-relaxed italic">"{t.quote}"</div>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="text-white font-medium text-sm">{t.name}</div>
                  <div className="text-white/50 text-xs mt-1">{t.role} · {t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-mint py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif-display text-5xl text-navy">Find your<br /><span className="italic">solution today.</span></h2>
          <p className="mt-5 text-foreground/65">Tell us your industry — we'll show you a live demo configured for your workflows.</p>
          <a href="/#demo" className="mt-8 inline-flex rounded-md bg-navy px-8 py-3.5 text-sm font-medium text-white hover:bg-navy-deep transition">
            Book an industry demo
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
