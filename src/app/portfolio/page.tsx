import type { Metadata } from "next";
import Nav from "@/components/Nav";
import PortfolioHero from "@/components/PortfolioHero";
import PortfolioAutomations from "@/components/PortfolioAutomations";
import Footer from "@/components/Footer";
import NoiseOverlay from "@/components/NoiseOverlay";
import ScrollAnimation from "@/components/ScrollAnimation";

const description =
  "Aeron Automation builds custom workflows and async AI systems—lead qualifiers, human-in-the-loop approvals, RAG email responders, and content pipelines—with clean error handling and recorded walkthrough handoffs.";

export const metadata: Metadata = {
  title: "Portfolio — Aeron.ai",
  description,
  openGraph: {
    title: "Portfolio — Aeron.ai",
    description,
    type: "website",
    siteName: "Aeron.ai",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <ScrollAnimation />
      <NoiseOverlay />
      <Nav />
      <main>
        <PortfolioHero />
        <PortfolioAutomations />
      </main>
      <Footer />
    </>
  );
}
