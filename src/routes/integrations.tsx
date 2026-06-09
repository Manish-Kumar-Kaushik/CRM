import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const categories = [
  {
    name: "ERP & Finance",
    tint: "bg-mint",
    tools: ["NetSuite", "SAP S/4HANA", "QuickBooks Online", "Xero", "Sage Intacct", "Microsoft Dynamics 365"],
  },
  {
    name: "eCommerce & Sales",
    tint: "bg-peach",
    tools: ["Shopify", "Shopify Plus", "BigCommerce", "WooCommerce", "Magento", "Amazon Seller"],
  },
  {
    name: "Marketing & CRM",
    tint: "bg-sky-soft",
    tools: ["HubSpot", "Salesforce", "Marketo", "Mailchimp", "ActiveCampaign", "Klaviyo"],
  },
  {
    name: "Payments & Billing",
    tint: "bg-butter",
    tools: ["Stripe", "Braintree", "Square", "Recurly", "Chargebee", "Avalara Tax"],
  },
  {
    name: "Communication",
    tint: "bg-blush",
    tools: ["Slack", "Microsoft Teams", "Twilio SMS", "Intercom", "Zendesk", "Gmail / Outlook"],
  },
  {
    name: "Documents & E-Sign",
    tint: "bg-cream",
    tools: ["DocuSign", "Adobe Sign", "PandaDoc", "Notion", "Google Workspace", "OneDrive"],
  },
  {
    name: "Logistics & Shipping",
    tint: "bg-mint",
    tools: ["ShipStation", "FedEx API", "UPS API", "Flexport", "Freightquote", "AfterShip"],
  },
  {
    name: "Productivity",
    tint: "bg-peach",
    tools: ["Asana", "Monday.com", "Jira", "ClickUp", "Zapier", "Make (Integromat)"],
  },
];

const highlights = [
  {
    icon: "🔌",
    title: "Native connectors",
    desc: "200+ pre-built integrations that sync in real time — no ETL pipelines or manual exports needed.",
    tint: "bg-mint",
  },
  {
    icon: "⚡",
    title: "Webhook & REST API",
    desc: "A full REST API and webhook system lets your engineering team build custom integrations in hours, not weeks.",
    tint: "bg-peach",
  },
  {
    icon: "🔄",
    title: "Bidirectional sync",
    desc: "Data flows both ways. Changes in NetSuite update Title CRM. Changes in Title CRM update NetSuite. Always in sync.",
    tint: "bg-sky-soft",
  },
  {
    icon: "🧩",
    title: "Zapier & Make",
    desc: "Connect any tool in your stack through Zapier or Make with 1,000+ pre-built automation templates.",
    tint: "bg-butter",
  },
];

const apiFeatures = [
  "RESTful API with OpenAPI 3.0 spec",
  "OAuth 2.0 and API key authentication",
  "Webhook subscriptions per event type",
  "Rate limits up to 10,000 req/min on Enterprise",
  "Sandbox environment for testing",
  "SDKs for Node.js, Python, and Ruby",
  "Postman collection included",
  "99.99% API uptime SLA",
];

export const Route = createFileRoute("/integrations")({
  head: () => ({
    meta: [
      { title: "Integrations — Title CRM" },
      { name: "description", content: "200+ native integrations for ERP, eCommerce, finance, communication, and logistics. Plus a full REST API for custom builds." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap" },
    ],
  }),
  component: IntegrationsPage,
});

function IntegrationsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-36 pb-28 text-white">
        <div className="absolute inset-0 grid-bg opacity-[0.08] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/70 mb-6">
            <span className="size-1.5 rounded-full bg-electric animate-pulse" />
            200+ Integrations
          </div>
          <h1 className="font-serif-display text-5xl md:text-7xl tracking-tight max-w-4xl mx-auto">
            Plays nicely with<br />
            <span className="italic">everything you use.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto">
            Native connectors, a full REST API, and Zapier/Make support — so Title CRM
            fits into your existing stack, not the other way around.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/#demo" className="rounded-md bg-electric-gradient px-6 py-3 text-sm font-medium text-white hover:opacity-95 transition shadow-glow">
              See integrations in action
            </a>
            <a href="/integrations#api" className="rounded-md bg-white/5 border border-white/15 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition">
              View API docs →
            </a>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((h) => (
            <div key={h.title} className={`${h.tint} rounded-[2rem] p-7 border border-border/50`}>
              <div className="text-3xl">{h.icon}</div>
              <h3 className="mt-4 font-serif-display text-xl text-navy">{h.title}</h3>
              <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Integration categories */}
      <section className="bg-cream py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Browse by category</div>
            <h2 className="mt-4 font-serif-display text-5xl text-navy">
              Connect your<br /><span className="italic">entire stack.</span>
            </h2>
            <p className="mt-5 text-foreground/65">
              All integrations sync bidirectionally in real time. SOC 2 Type II and ISO 27001 certified data handling.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div key={cat.name} className="bg-white rounded-[2rem] border border-border overflow-hidden">
                <div className={`${cat.tint} px-6 py-4 border-b border-border/50`}>
                  <div className="font-serif-display text-lg text-navy">{cat.name}</div>
                </div>
                <div className="p-4 space-y-1">
                  {cat.tools.map((t) => (
                    <div key={t} className="flex items-center gap-2 px-2 py-2 rounded-xl hover:bg-cream transition text-sm text-foreground/70 cursor-pointer">
                      <span className="size-1.5 rounded-full bg-electric flex-shrink-0" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API section */}
      <section id="api" className="bg-navy-deep py-28">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-sm font-medium text-electric uppercase tracking-widest">Developer API</div>
            <h2 className="mt-4 font-serif-display text-5xl text-white">
              Build anything<br /><span className="italic">on top of us.</span>
            </h2>
            <p className="mt-5 text-white/60 leading-relaxed">
              The Title CRM REST API gives your engineering team full access to every
              object in the platform — orders, customers, pipelines, events, and more.
              Build custom integrations, internal tools, or white-label experiences.
            </p>
            <div className="mt-8 flex gap-3">
              <a href="https://docs.titlecrm.com" className="rounded-md bg-electric-gradient px-5 py-2.5 text-sm font-medium text-white hover:opacity-95 transition">
                API Documentation
              </a>
              <a href="https://docs.titlecrm.com/sandbox" className="rounded-md glass-dark border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition">
                Try Sandbox
              </a>
            </div>
          </div>
          <div className="space-y-2">
            {apiFeatures.map((f) => (
              <div key={f} className="glass-dark rounded-xl px-5 py-3 text-sm text-white/70 flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-electric flex-shrink-0" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-peach py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif-display text-5xl text-navy">Don't see your tool?<br /><span className="italic">We'll build it.</span></h2>
          <p className="mt-5 text-foreground/65">Our integration team ships new native connectors every sprint. Submit a request and we'll prioritize based on customer demand.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="mailto:integrations@titlecrm.com" className="rounded-md bg-navy px-8 py-3.5 text-sm font-medium text-white hover:bg-navy-deep transition">
              Request an integration
            </a>
            <a href="/#demo" className="rounded-md border border-border bg-white px-8 py-3.5 text-sm font-medium text-navy hover:bg-cream transition">
              Talk to sales
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
