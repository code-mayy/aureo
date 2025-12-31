import { useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { BlogSection } from "@/components/BlogSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Footer } from "@/components/Footer";

const Blog = () => {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="relative min-h-screen">
    <Navbar />
      <main className="relative z-10">
        <div className="pt-24" />
        <BlogSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
