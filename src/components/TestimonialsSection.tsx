import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Button } from "./ui/button";

const testimonials = [
  {
    quote: "Aureo transformed our legacy systems into a modern, scalable platform. Their expertise in cloud migration saved us months of work and significantly reduced our operational costs.",
    author: "Sarah Chen",
    role: "CTO, TechVenture Inc.",
    avatar: "SC",
    rating: 5,
  },
  {
    quote: "The team at Aureo doesn't just deliver code—they deliver solutions. Their strategic approach to our digital transformation exceeded all expectations.",
    author: "Michael Rodriguez",
    role: "CEO, FinanceFlow",
    avatar: "MR",
    rating: 5,
  },
  {
    quote: "Working with Aureo felt like having an extension of our own team. Their commitment to quality and innovation is unmatched in the industry.",
    author: "Emily Thompson",
    role: "VP Engineering, HealthTech Global",
    avatar: "ET",
    rating: 5,
  },
  {
    quote: "From concept to deployment, Aureo guided us through every step. Our new platform has increased user engagement by 300%.",
    author: "David Kim",
    role: "Founder, StartupX",
    avatar: "DK",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
      rotateY: direction < 0 ? 15 : -15,
    }),
  };

  return (
    <section id="testimonials" ref={ref} className="py-32 relative overflow-hidden">
      {/* Background Glow Effects */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(35 50% 40% / 0.08) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-display text-sm uppercase tracking-[0.3em] mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto" style={{ perspective: "1200px" }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ 
                duration: 0.5, 
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              className="glass-card rounded-3xl p-8 md:p-12 relative"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Quote icon with 3D effect */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring" }}
                style={{ transform: "translateZ(30px)" }}
              >
                <Quote className="absolute top-8 left-8 w-14 h-14 text-primary/15" />
              </motion.div>
              
              <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
                {/* Star Rating */}
                <div className="flex gap-1 mb-6 justify-center">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0, rotate: -180 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                    >
                      <Star className="w-5 h-5 text-accent fill-accent" />
                    </motion.div>
                  ))}
                </div>

                <motion.p 
                  className="text-xl md:text-2xl leading-relaxed mb-10 text-foreground/90 text-center italic"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  "{testimonials[activeIndex].quote}"
                </motion.p>

                <motion.div 
                  className="flex items-center gap-4 justify-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-display font-bold text-xl shadow-lg">
                    {testimonials[activeIndex].avatar}
                  </div>
                  <div className="text-left">
                    <div className="font-display font-semibold text-lg">
                      {testimonials[activeIndex].author}
                    </div>
                    <div className="text-muted-foreground">
                      {testimonials[activeIndex].role}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Decorative 3D elements */}
              <div 
                className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-primary/10 to-transparent rounded-3xl"
                style={{ transform: "translateZ(-10px)" }}
              />
              <div 
                className="absolute top-0 left-0 w-32 h-32 border border-primary/10 rounded-full -translate-x-1/2 -translate-y-1/2"
                style={{ transform: "translateZ(5px)" }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <motion.div 
            className="flex items-center justify-center gap-6 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            <Button
              variant="glass"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full w-12 h-12"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setDirection(index > activeIndex ? 1 : -1);
                    setActiveIndex(index);
                  }}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === activeIndex
                      ? "w-10 bg-gradient-to-r from-primary to-accent"
                      : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>

            <Button
              variant="glass"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full w-12 h-12"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
