import { useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { Footer } from "@/components/Footer";

const Pricing = () => {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="relative min-h-screen">
    <Navbar />
      <main className="relative z-10">
        <div className="pt-24" />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;
