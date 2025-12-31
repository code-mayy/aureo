import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    subtitle: "For independent creators and freelancers",
    perks: ["Up to 5 projects", "Basic analytics", "Email support"],
    featured: false,
  },
  {
    name: "Pro",
    subtitle: "Growing teams who need collaboration tools",
    perks: ["Unlimited projects", "Advanced analytics", "Priority support", "Team seats"],
    featured: true,
  },
  {
    name: "Enterprise",
    subtitle: "Custom solutions for large organisations",
    perks: ["Dedicated account", "SLA & onboarding", "Single sign-on", "Custom integrations"],
    featured: false,
  },
];

export const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  return (
    <section id="pricing" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-display text-sm uppercase tracking-[0.3em] mb-4 block">
            Pricing
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
            Flexible <span className="gradient-text">Pricing</span> for teams of any size
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose a plan that scales with your needs — upgrade or customize anytime.
          </p>
        </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`relative rounded-2xl p-8 border border-border/40 bg-card/60 ${plan.featured ? "shadow-elevated scale-102 border-primary" : ""}`}
            >
              <div className="mb-4">
                <h3 className="text-2xl font-display font-semibold">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-2">{plan.subtitle}</p>
              </div>

              <ul className="space-y-3 mb-4">
                {plan.perks.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-muted-foreground">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-sm">{p}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-muted-foreground mb-4">Ideal for: <span className="text-foreground font-medium">{plan.name === 'Starter' ? 'Freelancers & solo creators' : plan.name === 'Pro' ? 'Growing teams' : 'Enterprises requiring SLAs'}</span></p>

              <button
                onClick={() => {
                  navigate('/contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full py-3 rounded-md font-medium ${plan.featured ? "bg-primary text-primary-foreground" : "bg-muted/40 text-foreground"}`}>
                {plan.featured ? "Get Pro" : plan.name === 'Enterprise' ? 'Contact Sales' : 'Choose'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
