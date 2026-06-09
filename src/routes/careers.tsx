import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const openRoles = [
  {
    title: "Senior Full-Stack Engineer",
    team: "Engineering",
    location: "Remote (US / AU)",
    type: "Full-time",
    tint: "bg-mint",
    desc: "Build the real-time sync engine, API layer, and customer-facing features powering 1.2M+ orders per day.",
  },
  {
    title: "Product Manager — Pipeline",
    team: "Product",
    location: "Sydney, AU or Remote",
    type: "Full-time",
    tint: "bg-peach",
    desc: "Own the pipeline and order management product area. Work directly with title companies, distributors, and logistics teams.",
  },
  {
    title: "Senior UX Designer",
    team: "Design",
    location: "Remote (US / AU)",
    type: "Full-time",
    tint: "bg-sky-soft",
    desc: "Shape the experience of a platform used by 12,000+ operations teams. Deep expertise in complex B2B SaaS required.",
  },
  {
    title: "Customer Success Manager",
    team: "Customer Success",
    location: "Austin, TX or Remote",
    type: "Full-time",
    tint: "bg-butter",
    desc: "Partner with enterprise customers post-onboarding to drive adoption, identify expansion opportunities, and ensure ROI.",
  },
  {
    title: "Staff Infrastructure Engineer",
    team: "Engineering",
    location: "Remote (US)",
    type: "Full-time",
    tint: "bg-blush",
    desc: "Own multi-region Kubernetes infrastructure, CI/CD pipelines, and the 99.99% uptime SLA across US and AU deployments.",
  },
  {
    title: "Enterprise Account Executive",
    team: "Sales",
    location: "New York, NY or Remote",
    type: "Full-time",
    tint: "bg-cream",
    desc: "Close enterprise deals with Fortune 1000 distributors, manufacturers, and logistics companies. $300K+ OTE.",
  },
  {
    title: "Head of Marketing",
    team: "Marketing",
    location: "Remote (US)",
    type: "Full-time",
    tint: "bg-mint",
    desc: "Lead demand gen, content, brand, and PLG motion for a $50M+ funded B2B SaaS company with strong product-market fit.",
  },
  {
    title: "Data Engineer",
    team: "Engineering",
    location: "Remote (US / AU)",
    type: "Full-time",
    tint: "bg-peach",
    desc: "Build the data pipelines and warehouse architecture powering our Revenue Intelligence dashboards and ML features.",
  },
];

const benefits = [
  {
    icon: "💰",
    title: "Competitive Compensation",
    desc: "Top-of-market salaries, equity grants at Series B valuations, and annual performance reviews with clear leveling.",
  },
  {
    icon: "🌍",
    title: "Remote-First",
    desc: "Work from anywhere in the US or Australia. We have optional hubs in Sydney, Austin, and New York — never required.",
  },
  {
    icon: "🏥",
    title: "Full Health Coverage",
    desc: "100% premium coverage for medical, dental, and vision for you and your dependents. No co-pays, no deductibles.",
  },
  {
    icon: "📚",
    title: "$3,000 Learning Budget",
    desc: "Annual budget for courses, conferences, books, and certifications. We pay for your growth — no approval needed.",
  },
  {
    icon: "🌴",
    title: "Unlimited PTO",
    desc: "Genuine unlimited PTO with a 20-day minimum we actually enforce. Burnout is not a badge of honour here.",
  },
  {
    icon: "🏡",
    title: "$2,500 Home Office",
    desc: "One-time stipend to set up your home office, plus $100/month for internet, phone, and coworking costs.",
  },
  {
    icon: "👶",
    title: "16 Weeks Parental Leave",
    desc: "16 weeks fully paid parental leave for all parents — birth, adoption, or surrogacy. No questions asked.",
  },
  {
    icon: "📈",
    title: "401(k) / Super Matching",
    desc: "4% 401(k) match (US) or 12% superannuation (AU). We take your long-term financial health seriously.",
  },
];

const values = [
  {
    icon: "🚀",
    title: "Ship with conviction",
    desc: "We move fast, but we stand behind every decision. No committee-driven mediocrity.",
  },
  {
    icon: "🧠",
    title: "Assume good intent",
    desc: "Direct feedback, no politics. We trust each other to handle honest conversations like adults.",
  },
  {
    icon: "📣",
    title: "Customer voice in every room",
    desc: "Every team talks to customers. Not just sales and CS — engineering, design, and data too.",
  },
  {
    icon: "🌱",
    title: "Grow or stagnate",
    desc: "We invest in people who want to be better next quarter than they are today.",
  },
];

const teams = [
  { name: "Engineering", count: "65+", tint: "bg-mint" },
  { name: "Product & Design", count: "20+", tint: "bg-peach" },
  { name: "Sales", count: "30+", tint: "bg-sky-soft" },
  { name: "Customer Success", count: "25+", tint: "bg-butter" },
  { name: "Marketing", count: "15+", tint: "bg-blush" },
  { name: "Operations & G&A", count: "25+", tint: "bg-cream" },
];

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Title CRM" },
      {
        name: "description",
        content:
          "Join the Title CRM team. We're hiring engineers, product managers, designers, and more. Remote-first, competitive pay, real equity.",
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
  component: CareersPage,
});

function CareersPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-36 pb-28 text-white">
        <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/70 mb-6">
            <span className="size-1.5 rounded-full bg-electric animate-pulse" />
            We're Hiring
          </div>
          <h1 className="font-serif-display text-5xl md:text-7xl tracking-tight max-w-4xl mx-auto">
            Do the best work
            <br />
            <span className="italic">of your career.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            We're building the operating platform for the world's order-driven businesses.
            Join a team of 180+ people who care deeply about craft, customers, and each other.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#open-roles"
              className="rounded-md bg-electric-gradient px-6 py-3 text-sm font-medium text-white hover:opacity-95 transition shadow-glow"
            >
              View open roles
            </a>
            <a
              href="#culture"
              className="rounded-md bg-white/5 border border-white/15 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
            >
              Our culture →
            </a>
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="bg-navy">
        <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { v: "180+", l: "Team members" },
            { v: "2", l: "Countries (US & AU)" },
            { v: "78%", l: "Remote workforce" },
            { v: "4.8★", l: "Glassdoor rating" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-serif-display text-4xl text-white">{s.v}</div>
              <div className="mt-1 text-sm text-white/55">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Culture */}
      <section id="culture" className="bg-background py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">How We Work</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              A culture built on
              <br />
              <span className="italic">real values.</span>
            </h2>
            <p className="mt-5 text-foreground/65">
              Not ping-pong tables and free snacks. Values that show up in how we make decisions, treat customers, and grow people.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-cream rounded-[2rem] p-8 border border-border/50 hover:-translate-y-1 transition-all duration-300">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-serif-display text-xl text-navy">{v.title}</h3>
                <p className="mt-3 text-sm text-foreground/65 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teams */}
      <section className="bg-navy-deep py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Our Teams</div>
            <h2 className="mt-4 font-serif-display text-4xl text-white">
              Find your <span className="italic">home.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {teams.map((t) => (
              <div key={t.name} className={`${t.tint} rounded-2xl p-5 text-center border border-border/50`}>
                <div className="font-serif-display text-3xl text-navy">{t.count}</div>
                <div className="mt-2 text-xs font-medium text-navy/70">{t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-background py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Benefits</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              We take care of
              <br />
              <span className="italic">our people.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white rounded-[2rem] border border-border p-7 hover:-translate-y-1 transition-all duration-300">
                <div className="text-3xl mb-4">{b.icon}</div>
                <h3 className="font-medium text-navy">{b.title}</h3>
                <p className="mt-3 text-sm text-foreground/60 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section id="open-roles" className="bg-cream py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Open Roles</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              {openRoles.length} positions
              <br />
              <span className="italic">ready to fill.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {openRoles.map((r) => (
              <div
                key={r.title}
                className={`${r.tint} rounded-[2rem] p-8 border border-border/50 group hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-electric uppercase tracking-wider">{r.team}</div>
                    <h3 className="mt-2 font-serif-display text-2xl text-navy">{r.title}</h3>
                  </div>
                  <span className="flex-shrink-0 size-9 rounded-full bg-navy/10 grid place-items-center text-navy group-hover:bg-navy group-hover:text-white transition-all">
                    →
                  </span>
                </div>
                <p className="mt-4 text-sm text-foreground/65 leading-relaxed">{r.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/60 border border-border/50 px-3 py-1 text-xs text-foreground/60">
                    📍 {r.location}
                  </span>
                  <span className="rounded-full bg-white/60 border border-border/50 px-3 py-1 text-xs text-foreground/60">
                    🕐 {r.type}
                  </span>
                </div>
                <a
                  href={`mailto:careers@titlecrm.com?subject=Application: ${r.title}`}
                  className="mt-6 inline-flex rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-navy-deep transition"
                >
                  Apply now →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Don't see your role */}
      <section className="bg-navy-deep py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif-display text-4xl text-white">
            Don't see your role?
            <br />
            <span className="italic">Reach out anyway.</span>
          </h2>
          <p className="mt-5 text-white/60">
            We hire exceptional people even when we don't have an open role listed.
            Send us your background and what you'd like to work on.
          </p>
          <a
            href="mailto:careers@titlecrm.com"
            className="mt-8 inline-flex rounded-md bg-electric-gradient px-8 py-3.5 text-sm font-medium text-white hover:opacity-95 transition shadow-glow"
          >
            careers@titlecrm.com
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
