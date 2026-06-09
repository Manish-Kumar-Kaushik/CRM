import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Intelligence } from "@/components/site/Intelligence";
import { Integrations } from "@/components/site/Integrations";
import { Workflows } from "@/components/site/Workflows";
import { Customers } from "@/components/site/Customers";
import { Collaboration } from "@/components/site/Collaboration";
import { Mobile } from "@/components/site/Mobile";
import { Reports } from "@/components/site/Reports";
import { Pricing } from "@/components/site/Pricing";
import { DemoCta } from "@/components/site/DemoCta";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Title CRM — Close more. Serve better." },
      { name: "description", content: "The friendliest CRM for order-driven teams. Unify pipelines, customers, fulfillment and revenue intelligence — built for distributors, manufacturers, logistics and service teams across the US and Australia." },
      { property: "og:title", content: "Title CRM — Close more. Serve better." },
      { property: "og:description", content: "The friendliest CRM for distributors, wholesalers, manufacturers, logistics and enterprise operations teams across the US and Australia." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap" },
    ],

  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <Intelligence />
      <Integrations />
      <Workflows />
      <Customers />
      <Collaboration />
      <Mobile />
      <Reports />
      <Pricing />
      <DemoCta />
      <Footer />
    </main>
  );
}
