import collab from "@/assets/collaboration.jpg";

export function Collaboration() {
  return (
    <section className="bg-mint py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-sm font-medium text-electric uppercase tracking-widest">Team collaboration</div>
          <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
            Sales, ops & warehouse — <span className="italic">one happy team.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/65">
            Comment threads, @mentions, file sharing and live presence next to every order,
            customer and task. Built for cross-functional teams across time zones.
          </p>
        </div>
        <div className="mt-12 rounded-[2rem] bg-white p-3 shadow-card border border-border overflow-hidden">
          <img src={collab} alt="Team collaboration" width={1500} height={1000} loading="lazy" className="w-full rounded-3xl" />
        </div>
      </div>
    </section>
  );
}
