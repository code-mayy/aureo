import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Send, Calendar, Clock, Linkedin } from "lucide-react";
import { Checkbox } from "./ui/checkbox";

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [optIn, setOptIn] = useState(false);

  const socialLinks = [
    { name: "LinkedIn", action: "Follow us", icon: Linkedin, url: "https://www.linkedin.com/company/aureo-services/" },
    { name: "X (Twitter)", action: "Follow us", icon: null, iconText: "𝕏", url: "#" },
    { name: "Instagram", action: "Follow us", icon: null, iconText: "📷", url: "#" },
    { name: "YouTube", action: "Subscribe", icon: null, iconText: "▶", url: "#" },
  ];

  return (
    <section id="contact" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left - Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="glass-card rounded-3xl p-8 md:p-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
                Get In <span className="gradient-text">Touch</span>
              </h2>
              
              <form className="space-y-6">
                {/* Row 1 */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Role Within Organization *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="e.g. CTO, Project Manager, etc."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Company Name *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Your company name"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Website (Optional)</label>
                    <input
                      type="url"
                      className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="https://yourcompany.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="+1 (555) 555-5555"
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Company Size *</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                      <option value="">Select company size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-500">201-500 employees</option>
                      <option value="500+">500+ employees</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Annual Revenue (Optional)</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                      <option value="">Select annual revenue</option>
                      <option value="0-100k">$0 - $100K</option>
                      <option value="100k-500k">$100K - $500K</option>
                      <option value="500k-1m">$500K - $1M</option>
                      <option value="1m-5m">$1M - $5M</option>
                      <option value="5m+">$5M+</option>
                    </select>
                  </div>
                </div>

                {/* Row 4 */}
                <div>
                  <label className="block text-sm font-medium mb-2">Project Budget *</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                    <option value="">Select project budget</option>
                    <option value="100-5k">$100 - $5,000</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k-100k">$50,000 - $100,000</option>
                    <option value="100k+">$100,000+</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium mb-2">How Can We Help? *</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    placeholder="Please describe your project needs and how we can assist you"
                  />
                </div>

                {/* Opt-in */}
                <div className="flex items-center space-x-3">
                  <Checkbox 
                    id="optIn" 
                    checked={optIn}
                    onCheckedChange={(checked) => setOptIn(checked as boolean)}
                    className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <label htmlFor="optIn" className="text-sm text-muted-foreground cursor-pointer">
                    Opt into email list for exclusive offerings and bonus AI content
                  </label>
                </div>

                <Button variant="hero" size="lg" className="w-full group">
                  Send Message
                  <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Right Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Social Links */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display font-semibold mb-4">Connect With Us</h3>
              <div className="space-y-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.url !== "#" ? "_blank" : undefined}
                    rel={social.url !== "#" ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                      {social.icon ? <social.icon className="w-5 h-5" /> : <span className="text-lg">{social.iconText}</span>}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{social.name}</div>
                      <div className="text-sm">{social.action}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Book a Discovery Call */}
            <div className="glass-card rounded-2xl p-6 bg-primary/5 border-primary/20">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">Book a Discovery Call</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Prefer to schedule a call directly? Choose a time that works for you.
              </p>
              <Button variant="outline" className="w-full border-border hover:bg-background/50">
                View Calendly
              </Button>
            </div>

            {/* Business Hours */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-primary" />
                <h3 className="font-display font-semibold">Business Hours</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 6:00 PM IST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Response Time</span>
                  <span className="font-medium">Within 24 hours</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
