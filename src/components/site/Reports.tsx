import reports from "@/assets/reports.jpg";

export function Reports() {
  return (
    <section className="bg-background py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-center">
          <div>
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Reports & analytics</div>
            <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
              Board-ready reports, <span className="italic">on demand.</span>
            </h2>
            <p className="mt-5 text-lg text-foreground/65">
              Pre-built dashboards for revenue, fulfillment, churn, AR aging and team
              performance — plus a drag-and-drop builder for everything else.
            </p>
            <div className="mt-8 space-y-3">
              {["Schedule exports to email, Slack or Drive","White-label PDF reporting","Row-level security by territory"].map(x => (
                <div key={x} className="flex items-center gap-3 text-sm">
                  <span className="size-2 rounded-full bg-electric"/> {x}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] bg-cream p-3 shadow-card border border-border">
            <img src={reports} alt="Reports" width={1600} height={1000} loading="lazy" className="rounded-3xl w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
