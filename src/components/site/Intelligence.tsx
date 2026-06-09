import bi from "@/assets/bi-dashboard.jpg";

const items = [
  { title: "Live revenue intelligence", body: "Pipeline-weighted forecasts updated as orders move.", tint: "bg-mint" },
  { title: "Cross-region analytics", body: "Compare US and AU performance in a single view.", tint: "bg-peach" },
  { title: "Cohort retention", body: "Surface at-risk accounts before they churn.", tint: "bg-butter" },
];

export function Intelligence() {
  return (
    <section id="intelligence" className="bg-background py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-sm font-medium text-electric uppercase tracking-widest">Business intelligence</div>
          <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
            Decisions in seconds,<br/><span className="italic">not weekly reports.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/65">
            Every order, customer and shipment flows into a real-time analytics layer
            engineered for finance, operations and revenue leaders.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div className="relative rounded-[2rem] bg-cream p-3 shadow-card border border-border">
            <img src={bi} alt="BI dashboard" width={1600} height={1000} loading="lazy" className="w-full rounded-3xl" />
          </div>
          <div className="space-y-4">
            {items.map((i) => (
              <div key={i.title} className={`${i.tint} rounded-3xl p-6 border border-border/50`}>
                <h3 className="font-serif-display text-2xl text-navy">{i.title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{i.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
