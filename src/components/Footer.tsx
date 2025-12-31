import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import aureoLogo from "@/assets/aureo-logo-new.png";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: [
      { label: "IT Consulting & Strategy", href: "/services" },
      { label: "Web & App Development", href: "/services" },
      { label: "Backend & API Development", href: "/services" },
      { label: "Automation & Workflow", href: "/services" },
      { label: "AI & Digital Transformation", href: "/services" },
    ],
    Company: [
      { label: "About Us", href: "/#about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
    Resources: [
      { label: "FAQ", href: "/faq" },
    ],
    Legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  };

  const handleLinkClick = (href: string) => {
    if (href.startsWith("/#")) {
      // Handle anchor links on home page
      const element = document.querySelector(href.replace("/", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="py-20 border-t border-border/50 relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.a
              href="/"
              className="flex items-center gap-3 mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <img 
                src={aureoLogo} 
                alt="Aureo Logo" 
                className="h-10 w-auto object-contain rounded-lg"
              />
              <span className="text-2xl font-display font-bold text-foreground tracking-wide">
                AUREO
              </span>
            </motion.a>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Delivering scalable digital solutions for modern businesses. 
              Transform your vision into reality with elegant technology.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Twitter, url: "#" },
                { Icon: Linkedin, url: "https://www.linkedin.com/company/aureo-services/" },
                { Icon: Github, url: "#" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target={social.url !== "#" ? "_blank" : undefined}
                  rel={social.url !== "#" ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <social.Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-semibold mb-4 text-foreground text-lg">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={() => handleLinkClick(link.href)}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Aureo Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link>
          </div>
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-3xl rounded-full" />
    </footer>
  );
};
