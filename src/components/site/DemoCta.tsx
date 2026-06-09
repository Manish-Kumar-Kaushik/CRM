export function DemoCta() {
  return (
    <section id="demo" className="bg-background py-28 relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="rounded-[2.5rem] bg-cream p-10 md:p-14 grid md:grid-cols-[1.2fr_1fr] gap-10 items-center border border-border shadow-soft relative overflow-hidden">
          <div className="absolute -top-10 -right-10 size-40 rounded-full bg-peach opacity-80 blur-2xl" />
          <div className="absolute -bottom-10 -left-10 size-48 rounded-full bg-mint opacity-70 blur-2xl" />

          <div className="relative">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Book a demo</div>
            <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
              See Title CRM<br/><span className="italic">on your data.</span>
            </h2>
            <p className="mt-5 text-foreground/65">
              A 30-minute walkthrough tailored to your industry — distribution, manufacturing,
              logistics or services. Available across US and AU business hours.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-foreground/65">
              <li>· Personalized pipeline configuration</li>
              <li>· Live integration with your existing stack</li>
              <li>· ROI estimate from your numbers</li>
            </ul>
          </div>

          <form className="relative space-y-3 bg-white rounded-3xl p-6 border border-border" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-3">
              <input className="rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric/30" placeholder="First name" />
              <input className="rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric/30" placeholder="Last name" />
            </div>
            <input className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric/30" placeholder="Work email" type="email" />
            <input className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric/30" placeholder="Company" />
            <select className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-electric/30">
              <option>Distribution & wholesale</option>
              <option>Manufacturing</option>
              <option>Logistics</option>
              <option>Services</option>
              <option>Enterprise operations</option>
            </select>
            <button className="w-full rounded-xl bg-navy hover:bg-navy-deep text-white px-5 py-3.5 text-sm font-medium transition">
              Book my demo
            </button>
            <p className="text-xs text-foreground/45 text-center">No credit card required · 14-day pilot</p>
          </form>
        </div>
      </div>
    </section>
  );
}
