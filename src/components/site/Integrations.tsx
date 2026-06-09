const logos = [
  "Shopify", "NetSuite", "QuickBooks", "Xero", "HubSpot", "Salesforce",
  "Slack", "Stripe", "Gmail", "Outlook", "SAP", "Zapier",
  "Twilio", "DocuSign", "Notion", "Asana",
];

const tints = ["bg-mint", "bg-peach", "bg-sky-soft", "bg-butter", "bg-blush", "bg-cream"];

export function Integrations() {
  return (
    <section id="integrations" className="bg-sky-soft py-28 relative overflow-hidden">
      <div className="absolute inset-0 dotted-bg opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-sm font-medium text-electric uppercase tracking-widest">Integrations</div>
          <h2 className="mt-4 font-serif-display text-5xl md:text-6xl text-navy">
            Plays nicely with <span className="italic">everything</span>.
          </h2>
          <p className="mt-5 text-foreground/65">
            200+ native integrations across commerce, ERP, accounting, communications and
            warehouse systems. SOC 2 Type II and ISO 27001 certified.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
          {logos.map((l, i) => (
            <div key={l} className={`${tints[i % tints.length]} rounded-3xl aspect-square grid place-items-center text-sm font-medium text-navy border border-border/50 hover:-translate-y-1 transition`}>
              {l}
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a href="#demo" className="rounded-full bg-navy px-6 py-3 text-sm font-medium text-white hover:bg-navy-deep transition">
            Browse all integrations →
          </a>
        </div>
      </div>
    </section>
  );
}
