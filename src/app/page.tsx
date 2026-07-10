import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import WhyAeron from "@/components/WhyAeron";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import NoiseOverlay from "@/components/NoiseOverlay";
import ScrollAnimation from "@/components/ScrollAnimation";

export default function Home() {
  return (
    <>
      <ScrollAnimation />
      <NoiseOverlay />
      <Nav />
      <main>
        <Hero />
        <Philosophy />
        <Services />
        <WhyAeron />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
