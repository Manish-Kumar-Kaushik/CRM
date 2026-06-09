import mobile from "@/assets/mobile-app.jpg";

export function Mobile() {
  return (
    <section className="bg-blush py-28 relative overflow-hidden">
      <div className="absolute -top-10 left-10 size-40 rounded-full bg-butter opacity-70 blur-2xl" />
      <div className="absolute bottom-10 right-10 size-56 rounded-full bg-mint opacity-60 blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="text-sm font-medium text-electric uppercase tracking-widest">Mobile app</div>
          <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
            Run your operation<br/><span className="italic">from anywhere.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/65">
            Approve orders, message customers, log notes and track shipments from native
            iOS and Android apps — fully offline-capable for warehouse and field teams.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <div className="bg-white rounded-full px-5 py-3 text-sm border border-border">★★★★★ 4.9 — App Store</div>
            <div className="bg-white rounded-full px-5 py-3 text-sm border border-border">★★★★★ 4.8 — Google Play</div>
          </div>
        </div>
        <div className="relative">
          <img src={mobile} alt="Mobile app" width={1200} height={1400} loading="lazy" className="w-full max-w-md mx-auto drop-shadow-2xl" />
        </div>
      </div>
    </section>
  );
}
