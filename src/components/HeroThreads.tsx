import { motion } from "framer-motion";

// Flowing Thread Component
const FlowingThread = ({ className, delay = 0, path, strokeWidth = 1 }: { className?: string; delay?: number; path: string; strokeWidth?: number }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 2, delay }}
    className={`absolute ${className}`}
  >
    <svg width="400" height="600" viewBox="0 0 400 600" className="overflow-visible">
      <defs>
        <linearGradient id={`threadGradient-${delay}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          <stop offset="30%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
          <stop offset="70%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={path}
        fill="none"
        stroke={`url(#threadGradient-${delay})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={{ pathLength: 0, pathOffset: 0 }}
        animate={{ pathLength: 1, pathOffset: [0, 1] }}
        transition={{
          pathLength: { duration: 3, delay, ease: "easeInOut" },
          pathOffset: { duration: 8, repeat: Infinity, ease: "linear", delay: delay + 3 }
        }}
      />
    </svg>
  </motion.div>
);

// Curved Thread with glow
const GlowingThread = ({ className, delay = 0, direction = "left" }: { className?: string; delay?: number; direction?: "left" | "right" }) => {
  const paths = {
    left: "M0,0 Q100,150 50,300 T100,600",
    right: "M100,0 Q0,150 50,300 T0,600"
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2, delay }}
      className={`absolute ${className}`}
    >
      <svg width="150" height="800" viewBox="0 0 150 800" className="overflow-visible">
        <defs>
          <linearGradient id={`glowGradient-hero-${delay}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="20%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
            <stop offset="50%" stopColor="hsl(var(--accent))" stopOpacity="0.4" />
            <stop offset="80%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
          <filter id={`glow-hero-${delay}`}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <motion.path
          d={paths[direction]}
          fill="none"
          stroke={`url(#glowGradient-hero-${delay})`}
          strokeWidth="2"
          strokeLinecap="round"
          filter={`url(#glow-hero-${delay})`}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, delay, ease: "easeInOut" }}
        />
        <motion.path
          d={paths[direction]}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="0.5"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeDasharray="5 10"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 5, delay: delay + 0.5, ease: "easeInOut" }}
        />
      </svg>
    </motion.div>
  );
};

// Spiral Thread
const SpiralThread = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, rotate: -90 }}
    animate={{ opacity: 0.5, rotate: 0 }}
    transition={{ duration: 3, delay }}
    className={`absolute ${className}`}
  >
    <svg width="300" height="300" viewBox="0 0 300 300" className="overflow-visible">
      <defs>
        <linearGradient id={`spiralGradient-hero-${delay}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.5" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <motion.path
        d="M150,150 m0,-120 a120,120 0 1,1 -1,0 m10,20 a100,100 0 1,0 1,0 m-20,20 a80,80 0 1,1 -1,0 m10,20 a60,60 0 1,0 1,0"
        fill="none"
        stroke={`url(#spiralGradient-hero-${delay})`}
        strokeWidth="1"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 6, delay, ease: "easeOut" }}
      />
    </svg>
  </motion.div>
);

// Connecting Thread Lines
const ConnectingThreads = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 0.4 }}
    transition={{ duration: 2, delay }}
    className={`absolute ${className}`}
  >
    <svg width="500" height="400" viewBox="0 0 500 400" className="overflow-visible">
      <defs>
        <linearGradient id={`connectGradient-hero-${delay}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.path
          key={i}
          d={`M0,${80 * i + 40} Q250,${80 * i + (i % 2 === 0 ? 80 : 0)} 500,${80 * i + 40}`}
          fill="none"
          stroke={`url(#connectGradient-hero-${delay})`}
          strokeWidth="0.8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ 
            duration: 3, 
            delay: delay + i * 0.3,
            ease: "easeInOut"
          }}
        />
      ))}
    </svg>
  </motion.div>
);

export const HeroThreads = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Glowing Threads */}
      <GlowingThread className="top-0 left-10" delay={0.2} direction="left" />
      <GlowingThread className="top-0 right-20" delay={0.5} direction="right" />
      <GlowingThread className="top-1/4 left-1/4" delay={0.8} direction="left" />
      <GlowingThread className="top-0 right-1/3" delay={1.1} direction="right" />
      
      {/* Spiral Threads */}
      <SpiralThread className="top-20 right-10" delay={0.4} />
      <SpiralThread className="bottom-20 left-5" delay={0.9} />
      <SpiralThread className="top-1/3 right-1/4" delay={1.3} />

      {/* Connecting Thread Lines */}
      <ConnectingThreads className="top-10 left-0" delay={0.3} />
      <ConnectingThreads className="top-1/3 right-0" delay={0.7} />

      {/* Flowing curved threads */}
      <FlowingThread 
        className="top-10 left-1/3" 
        delay={0.15} 
        path="M0,0 C50,100 100,50 150,150 S250,100 300,200 S400,250 400,400"
        strokeWidth={1.5}
      />
      <FlowingThread 
        className="top-20 right-10" 
        delay={0.45} 
        path="M400,0 C350,80 300,120 250,100 S150,180 100,250 S50,350 0,500"
        strokeWidth={1}
      />
      <FlowingThread 
        className="bottom-1/4 left-20" 
        delay={0.75} 
        path="M0,100 Q100,0 200,100 T400,100 Q350,200 300,300"
        strokeWidth={2}
      />
    </div>
  );
};
