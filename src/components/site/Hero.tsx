import dashboard from "@/assets/dashboard-hero.jpg";

const kpis = [
  { label: "Avg revenue lift", value: "+42%", sub: "after 90 days" },
  { label: "Order cycle time", value: "−68%", sub: "vs legacy CRM" },
  { label: "Fulfillment rate", value: "98.7%", sub: "across all SKUs" },
  { label: "Teams onboarded", value: "12k+", sub: "US & AU" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero pt-32 pb-24 text-white">
      <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/70">
            <span className="size-1.5 rounded-full bg-electric animate-pulse" />
            Now live in the United States &amp; Australia
          </div>
          <h1 className="mt-6 font-serif-display text-5xl md:text-7xl tracking-tight">
            The operating system
            <br />
            for <span className="italic">order-driven</span>
            <br />
            revenue teams.
          </h1>
          <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-2xl">
            Title CRM unifies pipeline, customers, fulfillment and revenue
            intelligence in one enterprise platform — purpose-built for
            distributors, manufacturers, logistics and service businesses.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#demo" className="rounded-md bg-electric-gradient px-6 py-3 text-sm font-medium text-white hover:opacity-95 transition shadow-glow">
              Book a demo
            </a>
            <a href="#intelligence" className="rounded-md bg-white/5 border border-white/15 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition">
              Explore the platform →
            </a>
          </div>
        </div>

        {/* Dashboard */}
        <div className="relative mt-16">
          <div className="absolute -inset-x-10 -inset-y-10 bg-electric/20 blur-3xl rounded-[3rem] opacity-40" />
          <div className="relative glass-dark rounded-2xl p-2 shadow-glow">
            <img
              src={dashboard}
              alt="Title CRM dashboard"
              width={1600}
              height={1024}
              className="w-full rounded-xl"
            />
          </div>
        </div>

        {/* KPI cards */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {kpis.map((k) => (
            <div key={k.label} className="glass-dark rounded-xl p-6">
              <div className="font-serif-display text-4xl text-white">
                {k.value}
              </div>
              <div className="mt-3 text-sm font-medium text-white/90">{k.label}</div>
              <div className="text-xs text-white/50">{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Logo strip */}
        <div className="mt-20 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Trusted by operations teams at
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-white/50 text-base font-semibold">
            {["NORTHWIND", "PACIFIC CO.", "MERIDIAN", "ATLAS LOGISTICS", "BLUEROCK", "HARBOUR"].map((l) => (
              <span key={l} className="tracking-widest">{l}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
