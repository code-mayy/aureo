import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Compass, Code2, Database, Workflow, Brain, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Compass,
    title: "IT Consulting & Strategy",
    description: "Strategic technology roadmaps aligned with your business goals. We assess, plan, and guide your digital transformation journey.",
    tags: ["Technology Assessment", "Digital Roadmapping", "IT Governance"],
  },
  {
    icon: Code2,
    title: "Web & Application Development",
    description: "Custom web applications and platforms built with modern technologies. Scalable, secure, and designed for exceptional user experiences.",
    tags: ["Custom Web Apps", "E-Commerce Solutions", "Progressive Web Apps"],
  },
  {
    icon: Database,
    title: "Backend & API Development",
    description: "Robust backend systems and APIs that power your applications. Microservices architecture, cloud-native solutions, and seamless integrations.",
    tags: ["RESTful APIs", "Microservices", "Cloud Integration"],
  },
  {
    icon: Workflow,
    title: "Automation & Workflow Solutions",
    description: "Streamline operations with intelligent automation. Reduce manual tasks, minimize errors, and boost productivity across your organization.",
    tags: ["Process Automation", "RPA Solutions", "Workflow Optimization"],
  },
  {
    icon: Brain,
    title: "AI & Digital Transformation",
    description: "Harness the power of artificial intelligence and machine learning. From predictive analytics to intelligent automation, we future-proof your business.",
    tags: ["AI Integration", "Machine Learning", "Data Analytics"],
  },
];

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-display text-sm uppercase tracking-[0.3em] mb-4 block">
            What We Do
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive technology solutions designed to accelerate your business growth
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="bg-card/50 border border-border/50 rounded-2xl p-8 h-full relative overflow-hidden transition-all duration-500 hover:border-border hover:bg-card/80">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-muted/50 border border-border/50 flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-foreground" />
                </div>
                
                {/* Title with arrow */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-display font-semibold text-foreground pr-4">
                    {service.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1 group-hover:text-primary transition-colors" />
                </div>
                
                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-xs rounded-full bg-muted/50 border border-border/50 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
