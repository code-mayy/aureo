import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const VideoBackground = () => {
  const [showVideo, setShowVideo] = useState(true);
  useEffect(() => {
    try {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      // On mobile/coarse pointers or reduced motion, disable video for performance
      setShowVideo(!prefersReduced && !isCoarse);
    } catch (e) {
      setShowVideo(true);
    }
  }, []);

  return (
    <div className="fixed inset-0 z-[-1]">
      {/* Background Video (disabled on mobile/reduced-motion) */}
      {showVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.4) sepia(0.2)" }}
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-network-connections-27611-large.mp4"
            type="video/mp4"
          />
        </video>
      ) : (
        // Static fallback for constrained devices
        <div className="absolute inset-0 w-full h-full object-cover" style={{ background: 'linear-gradient(180deg, rgba(250,246,241,0.95), rgba(250,246,241,0.9))' }} />
      )}

      {/* Warm overlay to match color theme */}
      <div className="video-overlay absolute inset-0" />

      {/* Subtle noise texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Animated gradient overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3 }}
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, hsl(35 50% 40% / 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, hsl(30 70% 45% / 0.06) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, hsl(35 30% 95% / 0.3) 0%, transparent 70%)
          `,
        }}
      />

      {/* Animated grid overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.06 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(hsl(35 50% 35% / 0.2) 1px, transparent 1px),
            linear-gradient(90deg, hsl(35 50% 35% / 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating light particles effect (kept minimal) */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(showVideo ? 6 : 2)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary/20"
            initial={{ 
              x: `${Math.random() * 100}%`, 
              y: `${Math.random() * 100}%`,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: [null, `${Math.random() * 100}%`],
              x: [null, `${Math.random() * 100}%`],
            }}
            transition={{ 
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "linear"
            }}
          />
        ))}
      </div>
    </div>
  );
};
