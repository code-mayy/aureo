import { useRef } from "react";
import { useScroll } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { TeamSection } from "@/components/TeamSection";
import { Footer } from "@/components/Footer";
import { VideoBackground } from "@/components/VideoBackground";
import { FloatingElements } from "@/components/FloatingElements";

const Index = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative min-h-screen">
      <VideoBackground />
      <FloatingElements scrollYProgress={scrollYProgress} />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
