import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
}

const CursorTrail = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const [showCursorTrail, setShowCursorTrail] = useState(true);

  const addParticle = useCallback((x: number, y: number) => {
    const newParticle: Particle = {
      id: Date.now() + Math.random(),
      x,
      y,
    };
    setParticles((prev) => [...prev.slice(-8), newParticle]);
  }, []);

  useEffect(() => {
    try {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      if (prefersReduced || isCoarse) {
        setShowCursorTrail(false);
        return;
      }
    } catch (e) {
      // ignore
    }
    let lastTime = 0;
    const throttleMs = 50;

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime > throttleMs) {
        // update position and particle at a throttled rate
        setMousePos({ x: e.clientX, y: e.clientY });
        addParticle(e.clientX, e.clientY);
        lastTime = now;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [addParticle]);

  useEffect(() => {
    const cleanup = setInterval(() => {
      setParticles((prev) => prev.slice(1));
    }, 120);
    return () => clearInterval(cleanup);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      
      {/* Main cursor glow */}
      {showCursorTrail && (
      <motion.div
        className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.6) 0%, transparent 70%)',
          boxShadow: '0 0 20px hsl(var(--primary) / 0.4), 0 0 40px hsl(var(--primary) / 0.2)',
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      )}

      {/* Particle trail */}
      {showCursorTrail && (
        <AnimatePresence>
          {particles.map((particle, index) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full"
              style={{
                left: particle.x,
                top: particle.y,
                width: Math.max(4, 8 - index * 0.6),
                height: Math.max(4, 8 - index * 0.6),
              }}
              initial={{ 
                opacity: 0.7, 
                scale: 1,
                x: '-50%',
                y: '-50%',
              }}
              animate={{ 
                opacity: 0, 
                scale: 0.2,
                x: '-50%',
                y: '-50%',
              }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: 0.6, 
                ease: 'easeOut' 
              }}
            >
              <div 
                className="w-full h-full rounded-full"
                style={{
                  background: `radial-gradient(circle, hsl(var(--primary)) 0%, hsl(var(--primary-glow)) 50%, transparent 100%)`,
                  boxShadow: `0 0 ${4 + index}px hsl(var(--primary) / 0.45)`,
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
};

export default CursorTrail;
