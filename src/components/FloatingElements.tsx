import { motion, useTransform, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import aureoLogo from "@/assets/aureo-logo-new.png";

interface FloatingElementProps {
  scrollYProgress: any;
}

const FloatingLogo = ({ className, delay = 0, size = 80, rotate3d = false }: { className?: string; delay?: number; size?: number; rotate3d?: boolean }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, rotateY: rotate3d ? -180 : 0 }}
    animate={{ opacity: 0.6, scale: 1, rotateY: 0 }}
    transition={{ duration: 1.5, delay, type: "spring" }}
    className={`absolute ${className}`}
    style={{ perspective: "1000px" }}
  >
    <div 
      className="floating-element"
      style={{ 
        transformStyle: "preserve-3d",
        transform: rotate3d ? "rotateX(15deg) rotateY(20deg)" : "none"
      }}
    >
      <img 
        src={aureoLogo} 
        alt="" 
        className="rounded-lg opacity-50 drop-shadow-lg"
        style={{ width: size, height: 'auto' }}
      />
    </div>
  </motion.div>
);

const Cube3D = ({ className, delay = 0, size = 60 }: { className?: string; delay?: number; size?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, rotateX: -45, rotateY: -45 }}
    animate={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }}
    transition={{ duration: 1.5, delay, type: "spring" }}
    className={`absolute ${className}`}
    style={{ perspective: "1000px" }}
  >
    <div 
      className="relative floating-element"
      style={{ 
        width: size, 
        height: size,
        transformStyle: "preserve-3d",
        transform: "rotateX(-20deg) rotateY(30deg)"
      }}
    >
      {/* Front face */}
      <div 
        className="absolute inset-0 border border-primary/40 bg-gradient-to-br from-primary/10 to-transparent backdrop-blur-sm"
        style={{ transform: `translateZ(${size/2}px)` }}
      />
      {/* Back face */}
      <div 
        className="absolute inset-0 border border-primary/20 bg-primary/5"
        style={{ transform: `translateZ(-${size/2}px) rotateY(180deg)` }}
      />
      {/* Left face */}
      <div 
        className="absolute inset-0 border border-primary/30 bg-gradient-to-r from-primary/15 to-transparent"
        style={{ transform: `rotateY(-90deg) translateZ(${size/2}px)`, width: size, height: size }}
      />
      {/* Right face */}
      <div 
        className="absolute inset-0 border border-primary/25 bg-primary/8"
        style={{ transform: `rotateY(90deg) translateZ(${size/2}px)`, width: size, height: size }}
      />
      {/* Top face */}
      <div 
        className="absolute inset-0 border border-accent/30 bg-gradient-to-b from-accent/15 to-transparent"
        style={{ transform: `rotateX(90deg) translateZ(${size/2}px)`, width: size, height: size }}
      />
      {/* Bottom face */}
      <div 
        className="absolute inset-0 border border-primary/20 bg-primary/5"
        style={{ transform: `rotateX(-90deg) translateZ(${size/2}px)`, width: size, height: size }}
      />
    </div>
  </motion.div>
);

const Pyramid3D = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, rotateY: -180 }}
    animate={{ opacity: 0.7, scale: 1, rotateY: 0 }}
    transition={{ duration: 2, delay, type: "spring" }}
    className={`absolute ${className}`}
    style={{ perspective: "800px" }}
  >
    <div className="relative floating-element-delayed" style={{ transformStyle: "preserve-3d", transform: "rotateX(-15deg) rotateY(25deg)" }}>
      <svg width="80" height="80" viewBox="0 0 80 80" className="text-accent/40">
        <polygon points="40,5 75,70 5,70" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="40,5 40,45 5,70" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="0.5" />
        <polygon points="40,5 40,45 75,70" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="0.5" />
        <line x1="40" y1="5" x2="40" y2="70" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
      </svg>
    </div>
  </motion.div>
);

const GoldenSpiral3D = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5, rotateZ: -90 }}
    animate={{ opacity: 0.5, scale: 1, rotateZ: 0 }}
    transition={{ duration: 2, delay }}
    className={`absolute ${className}`}
    style={{ perspective: "600px" }}
  >
    <div className="floating-element" style={{ transformStyle: "preserve-3d", transform: "rotateX(10deg) rotateY(-15deg)" }}>
      <svg width="120" height="120" viewBox="0 0 120 120" className="text-primary/35">
        <path
          d="M60 10 A50 50 0 0 1 110 60 A35 35 0 0 1 75 95 A25 25 0 0 1 50 70 A15 15 0 0 1 65 55 A10 10 0 0 1 55 65"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect x="60" y="10" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
        <rect x="60" y="60" width="35" height="35" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
        <rect x="50" y="60" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
        <circle cx="60" cy="60" r="4" fill="currentColor" opacity="0.6" />
      </svg>
    </div>
  </motion.div>
);

const HexagonGrid3D = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, rotateX: 45, scale: 0.8 }}
    animate={{ opacity: 0.4, rotateX: 0, scale: 1 }}
    transition={{ duration: 1.8, delay }}
    className={`absolute ${className}`}
    style={{ perspective: "500px" }}
  >
    <div className="floating-element-delayed" style={{ transformStyle: "preserve-3d", transform: "rotateX(20deg) rotateY(10deg)" }}>
      <svg width="100" height="100" viewBox="0 0 100 100" className="text-primary/30">
        <polygon points="50,5 90,27 90,73 50,95 10,73 10,27" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="50,20 75,35 75,65 50,80 25,65 25,35" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1" />
        <polygon points="50,35 62,43 62,57 50,65 38,57 38,43" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.4" />
      </svg>
    </div>
  </motion.div>
);

const RingElement3D = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, rotateX: -60 }}
    animate={{ opacity: 0.5, scale: 1, rotateX: 0 }}
    transition={{ duration: 1.5, delay, type: "spring" }}
    className={`absolute ${className}`}
    style={{ perspective: "800px" }}
  >
    <div className="rotate-slow" style={{ transformStyle: "preserve-3d", transform: "rotateX(70deg)" }}>
      <div className="w-24 h-24 rounded-full border-2 border-primary/40" />
      <div className="absolute inset-2 rounded-full border border-accent/30" />
      <div className="absolute inset-4 rounded-full border border-primary/20" />
    </div>
  </motion.div>
);

const FloatingOrb = ({ className, delay = 0, color = "primary" }: { className?: string; delay?: number; color?: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.5, delay }}
    className={`absolute ${className}`}
  >
    <div className="relative">
      <div className={`w-32 h-32 rounded-full bg-${color}/8 blur-2xl pulse-glow`} />
      <div className={`absolute inset-4 rounded-full bg-${color}/5 blur-xl`} />
    </div>
  </motion.div>
);

const DataNode = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 0.6, scale: 1 }}
    transition={{ duration: 1, delay }}
    className={`absolute ${className}`}
  >
    <div className="relative">
      <div className="w-4 h-4 rounded-full bg-primary/50 pulse-glow" />
      <div className="absolute top-1/2 left-full w-20 h-px bg-gradient-to-r from-primary/50 to-transparent" />
      <div className="absolute top-full left-1/2 w-px h-16 bg-gradient-to-b from-primary/50 to-transparent" />
      <div className="absolute top-1/2 right-full w-12 h-px bg-gradient-to-l from-primary/40 to-transparent" />
    </div>
  </motion.div>
);

const CodeBracket3D = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -30, rotateY: -30 }}
    animate={{ opacity: 0.4, x: 0, rotateY: 0 }}
    transition={{ duration: 1.5, delay }}
    className={`absolute font-display text-5xl text-primary/30 ${className}`}
    style={{ perspective: "500px", transformStyle: "preserve-3d", transform: "rotateY(15deg)" }}
  >
    <span className="floating-element inline-block">&lt;/&gt;</span>
  </motion.div>
);

export const FloatingElements = ({ scrollYProgress }: FloatingElementProps) => {
  // Avoid rendering heavy floating elements on touch devices or when user prefers reduced motion
  const [showEffects, setShowEffects] = useState(false);
  useEffect(() => {
    try {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      setShowEffects(!prefersReduced && !isCoarse);
    } catch (e) {
      setShowEffects(true);
    }
  }, []);

  // If effects are disabled (mobile/reduced motion), render nothing to avoid scroll lag
  // Smooth spring-based transforms for fluid motion
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  
  // Parallax Y movements (different speeds for depth)
  const y1 = useTransform(smoothProgress, [0, 1], [0, -400]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, -600]);
  const y3 = useTransform(smoothProgress, [0, 1], [0, -250]);
  const y4 = useTransform(smoothProgress, [0, 1], [0, -800]);
  
  // Dramatic zoom effects (scale in/out as you scroll)
  const scale1 = useTransform(smoothProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [0.5, 2.5, 0.8, 3, 0.6, 1.5]);
  const scale2 = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [1.5, 0.3, 2.8, 0.5, 2]);
  const scale3 = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0.4, 3.5, 0.3, 2.5]);
  const scale4 = useTransform(smoothProgress, [0, 0.15, 0.35, 0.55, 0.75, 1], [1.2, 0.4, 2.5, 0.6, 3, 0.8]);
  const scale5 = useTransform(smoothProgress, [0, 0.2, 0.5, 0.8, 1], [2, 0.5, 3.5, 0.4, 1.8]);
  const scale6 = useTransform(smoothProgress, [0, 0.4, 0.7, 1], [0.6, 3, 0.5, 2.2]);
  
  // Rotation effects
  const rotate1 = useTransform(smoothProgress, [0, 1], [0, 360]);
  const rotate2 = useTransform(smoothProgress, [0, 1], [0, -240]);
  const rotate3 = useTransform(smoothProgress, [0, 1], [0, 540]);
  
  // 3D rotations
  const rotateX1 = useTransform(smoothProgress, [0, 1], [0, 90]);
  const rotateY1 = useTransform(smoothProgress, [0, 1], [-30, 60]);
  const rotateX2 = useTransform(smoothProgress, [0, 1], [30, -60]);
  const rotateY2 = useTransform(smoothProgress, [0, 1], [0, 180]);
  
  // Opacity based on scroll (pulsing visibility)
  const opacity1 = useTransform(smoothProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [0.3, 1, 0.5, 1, 0.4, 0.8]);
  const opacity2 = useTransform(smoothProgress, [0, 0.3, 0.6, 1], [0.5, 1, 0.6, 0.9]);
  const opacity3 = useTransform(smoothProgress, [0, 0.5, 1], [1, 0.3, 1]);

  // X movements for horizontal parallax
  const x1 = useTransform(smoothProgress, [0, 1], [0, 200]);
  const x2 = useTransform(smoothProgress, [0, 1], [0, -150]);
  const x3 = useTransform(smoothProgress, [0, 0.5, 1], [-100, 100, -50]);

  // If effects are disabled (mobile/reduced motion), render nothing to avoid scroll lag
  if (!showEffects) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large Glow Orbs - Background Layer with dramatic zoom */}
      <motion.div style={{ y: y1, scale: scale1, opacity: opacity1 }}>
        <FloatingOrb className="top-10 left-5" delay={0.1} />
      </motion.div>
      <motion.div style={{ y: y3, scale: scale5, opacity: opacity3 }}>
        <FloatingOrb className="top-1/3 right-10" delay={0.4} color="accent" />
      </motion.div>
      <motion.div style={{ y: y2, scale: scale3, x: x1, opacity: opacity2 }}>
        <FloatingOrb className="bottom-1/4 left-1/3" delay={0.7} />
      </motion.div>

      {/* 3D Cubes with intense zoom */}
      <motion.div style={{ y: y2, scale: scale1, rotate: rotate1, rotateX: rotateX1, rotateY: rotateY1 }}>
        <Cube3D className="top-24 right-1/4" delay={0.2} size={50} />
      </motion.div>
      <motion.div style={{ y: y4, scale: scale4, rotate: rotate2, rotateX: rotateX2 }}>
        <Cube3D className="top-1/2 left-12" delay={0.5} size={70} />
      </motion.div>
      <motion.div style={{ y: y1, scale: scale6, x: x2, rotateY: rotateY2 }}>
        <Cube3D className="bottom-1/3 right-16" delay={0.8} size={45} />
      </motion.div>
      <motion.div style={{ y: y3, scale: scale3, rotate: rotate3, opacity: opacity3 }}>
        <Cube3D className="top-3/4 left-1/3" delay={1.1} size={55} />
      </motion.div>
      <motion.div style={{ y: y2, scale: scale5, x: x3, rotateX: rotateX1 }}>
        <Cube3D className="top-1/3 left-2/3" delay={0.6} size={40} />
      </motion.div>

      {/* Floating Logos (replaced pyramids) with zoom pulses */}
      <motion.div style={{ y: y3, scale: scale2, rotate: rotate1, opacity: opacity2 }}>
        <FloatingLogo className="top-40 left-1/4" delay={0.3} size={90} rotate3d />
      </motion.div>
      <motion.div style={{ y: y1, scale: scale5, x: x1, opacity: opacity1 }}>
        <FloatingLogo className="bottom-1/2 right-1/3" delay={0.9} size={100} />
      </motion.div>
      <motion.div style={{ y: y4, scale: scale6, rotate: rotate2 }}>
        <FloatingLogo className="top-2/3 left-10" delay={1.2} size={85} rotate3d />
      </motion.div>

      {/* Floating Aureo Logos with parallax */}
      <motion.div style={{ y: y2, scale: scale1, rotate: rotate2, opacity: opacity1 }}>
        <FloatingLogo className="top-20 right-20" delay={0.35} size={100} rotate3d />
      </motion.div>
      <motion.div style={{ y: y4, scale: scale3, x: x2, opacity: opacity3 }}>
        <FloatingLogo className="bottom-40 left-20" delay={0.75} size={120} />
      </motion.div>
      <motion.div style={{ y: y1, scale: scale5, rotate: rotate3, x: x3 }}>
        <FloatingLogo className="top-2/3 right-1/4" delay={1.0} size={80} rotate3d />
      </motion.div>
      <motion.div style={{ y: y3, scale: scale2, x: x1, opacity: opacity2 }}>
        <FloatingLogo className="top-1/4 left-1/3" delay={0.5} size={90} />
      </motion.div>
      <motion.div style={{ y: y2, scale: scale6, rotate: rotate1, rotateY: rotateY1 }}>
        <FloatingLogo className="bottom-1/3 right-1/2" delay={0.85} size={110} rotate3d />
      </motion.div>
      <motion.div style={{ y: y4, scale: scale4, opacity: opacity1 }}>
        <FloatingLogo className="top-1/2 left-10" delay={1.2} size={70} />
      </motion.div>

      {/* Hexagon Grids zooming in and out */}
      <motion.div style={{ y: y3, scale: scale4, rotate: rotate3, opacity: opacity2, rotateX: rotateX2 }}>
        <HexagonGrid3D className="top-32 left-16" delay={0.4} />
      </motion.div>
      <motion.div style={{ y: y2, scale: scale6, x: x1, rotateY: rotateY1 }}>
        <HexagonGrid3D className="bottom-20 right-24" delay={0.85} />
      </motion.div>

      {/* 3D Rings with extreme zoom */}
      <motion.div style={{ y: y4, scale: scale2, rotate: rotate1, rotateX: rotateX1 }}>
        <RingElement3D className="top-1/4 right-12" delay={0.5} />
      </motion.div>
      <motion.div style={{ y: y1, scale: scale5, rotate: rotate2, opacity: opacity3 }}>
        <RingElement3D className="bottom-1/4 left-1/4" delay={0.95} />
      </motion.div>
      <motion.div style={{ y: y2, scale: scale4, x: x3, rotateY: rotateY2 }}>
        <RingElement3D className="top-3/5 right-1/3" delay={0.7} />
      </motion.div>

      {/* Data Nodes with scale breathing */}
      <motion.div style={{ y: y2, scale: scale1, opacity: opacity1 }}>
        <DataNode className="top-1/3 left-32" delay={0.45} />
      </motion.div>
      <motion.div style={{ y: y3, scale: scale6, opacity: opacity2 }}>
        <DataNode className="top-1/2 right-40" delay={0.65} />
      </motion.div>
      <motion.div style={{ y: y1, scale: scale3, opacity: opacity3 }}>
        <DataNode className="bottom-1/3 left-1/2" delay={1.05} />
      </motion.div>
      <motion.div style={{ y: y4, scale: scale5, x: x2 }}>
        <DataNode className="top-3/4 right-1/3" delay={0.55} />
      </motion.div>
      <motion.div style={{ y: y2, scale: scale4, x: x1 }}>
        <DataNode className="top-1/5 left-1/2" delay={0.8} />
      </motion.div>

      {/* Code Brackets with zoom pulses */}
      <motion.div style={{ y: y1, scale: scale2, rotate: rotate1, opacity: opacity2 }}>
        <CodeBracket3D className="top-48 left-1/3" delay={0.6} />
      </motion.div>
      <motion.div style={{ y: y3, scale: scale5, x: x2, opacity: opacity1 }}>
        <CodeBracket3D className="bottom-1/2 right-20" delay={1.15} />
      </motion.div>
      <motion.div style={{ y: y4, scale: scale6, rotate: rotate3, x: x3 }}>
        <CodeBracket3D className="top-4/5 left-16" delay={0.9} />
      </motion.div>
    </div>
  );
};
