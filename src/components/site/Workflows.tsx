import workflow from "@/assets/workflow.jpg";

export function Workflows() {
  return (
    <section id="workflows" className="bg-peach py-28">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="text-sm font-medium text-electric uppercase tracking-widest">Workflow automation</div>
          <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
            From order to delivery, <span className="italic">on autopilot.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/65">
            Drag-and-drop automations route orders, sync inventory, trigger fulfillment and
            update CRM records — without code and without engineering tickets.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              "Trigger flows from any order, customer or pipeline event",
              "Branch logic across teams, regions and SKUs",
              "Built-in approval steps for high-value orders",
              "Audit log on every action, every run",
            ].map((b) => (
              <li key={b} className="flex gap-3 text-sm">
                <span className="mt-0.5 size-5 rounded-full bg-navy grid place-items-center text-white text-xs">✓</span>
                <span className="text-foreground">{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[2rem] bg-white p-3 shadow-card border border-border">
          <img src={workflow} alt="Workflow automation" width={1600} height={1000} loading="lazy" className="rounded-3xl w-full" />
        </div>
      </div>
    </section>
  );
}
