import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { ArrowRight, Play } from "lucide-react";
import { HeroThreads } from "./HeroThreads";
export const HeroSection = () => {
  const ref = useRef(null);
  const navigate = useNavigate();
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const handleStartProject = () => {
    navigate("/contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Thread Effects - Hero Only */}
      <HeroThreads />
      <motion.div style={{
      y,
      opacity,
      scale
    }} className="container mx-auto px-6 text-center relative z-10">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8
      }} className="mb-6">
          
        </motion.div>

        <motion.h1 initial={{
        opacity: 0,
        y: 40
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1,
        delay: 0.2
      }} className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-tight">
          <span className="text-foreground">Your Partner in</span>
          <br />
          <span className="gradient-text">Digital Evolution</span>
        </motion.h1>

        <motion.p initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4
      }} className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
          Aureo combines strategic consulting with hands-on software engineering to design 
          and build scalable, production-ready digital solutions for modern businesses.
        </motion.p>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.6
      }} className="flex justify-center">
          <Button variant="hero" size="lg" className="group" onClick={handleStartProject}>
            Start Your Project
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* Stats */}
        
      </motion.div>

    </section>;
};