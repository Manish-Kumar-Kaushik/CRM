import profile from "@/assets/customer-profile.jpg";

export function Customers() {
  return (
    <section className="bg-background py-28">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div className="rounded-[2rem] bg-cream p-3 shadow-card border border-border overflow-hidden order-2 lg:order-1">
          <img src={profile} alt="Customer profile" width={1400} height={1000} loading="lazy" className="w-full rounded-3xl" />
        </div>
        <div className="order-1 lg:order-2">
          <div className="text-sm font-medium text-electric uppercase tracking-widest">Customer management</div>
          <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
            One profile,<br/><span className="italic">every signal.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/65">
            A 360° view of every account — orders, deals, conversations, contracts and lifetime
            value, unified across territories and business units.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { k: "$284K", v: "Avg lifetime value", tint: "bg-mint" },
              { k: "12s", v: "To surface account history", tint: "bg-peach" },
              { k: "98%", v: "Data accuracy", tint: "bg-sky-soft" },
              { k: "0", v: "Manual spreadsheets", tint: "bg-butter" },
            ].map((s) => (
              <div key={s.v} className={`${s.tint} rounded-3xl p-5 border border-border/50`}>
                <div className="font-serif-display text-4xl text-navy">{s.k}</div>
                <div className="text-sm text-foreground/70 mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
