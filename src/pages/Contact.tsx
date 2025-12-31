import { useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Contact = () => {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="relative min-h-screen">
    <Navbar />
      <main className="relative z-10">
        <div className="pt-24" />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
