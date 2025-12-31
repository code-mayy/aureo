import { useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { Footer } from "@/components/Footer";

const Services = () => {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="relative min-h-screen">
    <Navbar />
      <main className="relative z-10">
        <div className="pt-24" />
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Services;
