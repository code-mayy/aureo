import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqCategories = [
  {
    title: "General Questions",
    faqs: [
      {
        question: "What services does Aureo provide?",
        answer: "Aureo provides comprehensive IT consulting and development services including web and mobile app development, backend and API development, automation and workflow solutions, AI integration, and digital transformation strategies. We work with businesses of all sizes to deliver scalable, elegant digital solutions."
      },
      {
        question: "How long has Aureo been in business?",
        answer: "Aureo was founded with a mission to bridge the gap between innovative technology and practical business solutions. Our team brings decades of combined experience in software development, AI, and digital transformation across various industries."
      },
      {
        question: "What industries do you serve?",
        answer: "We serve a wide range of industries including healthcare, finance, e-commerce, education, manufacturing, and startups. Our solutions are tailored to meet the specific needs and regulatory requirements of each industry."
      },
      {
        question: "Where is Aureo located?",
        answer: "Aureo operates globally with team members across multiple time zones, allowing us to provide responsive support and development services to clients worldwide. We work with clients remotely and can arrange on-site consultations when needed."
      }
    ]
  },
  {
    title: "Project & Pricing",
    faqs: [
      {
        question: "How do you price your projects?",
        answer: "Our pricing is flexible and depends on the scope, complexity, and timeline of your project. We offer fixed-price quotes for well-defined projects and hourly or retainer-based arrangements for ongoing work. Contact us for a personalized quote based on your specific requirements."
      },
      {
        question: "What is your typical project timeline?",
        answer: "Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while a complex application could take 3-6 months. During our initial consultation, we'll provide a detailed timeline based on your specific needs and priorities."
      },
      {
        question: "Do you offer ongoing support and maintenance?",
        answer: "Yes, we offer comprehensive support and maintenance packages to ensure your solution continues to perform optimally. This includes bug fixes, security updates, performance optimization, and feature enhancements as your business grows."
      },
      {
        question: "What is your payment structure?",
        answer: "We typically work with a milestone-based payment structure. This usually includes an initial deposit to begin work, followed by payments at key project milestones, with the final payment upon project completion and approval."
      }
    ]
  },
  {
    title: "Technical Questions",
    faqs: [
      {
        question: "What technologies do you work with?",
        answer: "We work with a modern tech stack including React, Next.js, Node.js, Python, TypeScript, and various cloud platforms (AWS, Google Cloud, Azure). We also specialize in AI integration using tools like OpenAI, LangChain, Claude, and automation platforms like n8n."
      },
      {
        question: "Do you provide source code ownership?",
        answer: "Yes, upon project completion and final payment, you receive full ownership of the source code and all related assets. We believe in transparent partnerships where you have complete control over your digital products."
      },
      {
        question: "How do you ensure security in your projects?",
        answer: "Security is built into every stage of our development process. We follow industry best practices including secure coding standards, regular security audits, data encryption, and compliance with relevant regulations like GDPR and HIPAA where applicable."
      },
      {
        question: "Can you integrate with our existing systems?",
        answer: "Absolutely. We specialize in API development and system integration. Whether you need to connect to existing databases, third-party services, or legacy systems, we can create seamless integrations that enhance your current infrastructure."
      }
    ]
  },
  {
    title: "Working With Us",
    faqs: [
      {
        question: "How do I get started with Aureo?",
        answer: "Getting started is easy! Simply reach out through our contact form or book a discovery call. We'll discuss your project requirements, provide initial recommendations, and create a proposal tailored to your needs."
      },
      {
        question: "What is your development process?",
        answer: "We follow an agile development methodology with regular sprints, continuous feedback loops, and transparent communication. You'll have access to project updates, demos, and the opportunity to provide input throughout the development cycle."
      },
      {
        question: "How do you handle communication during projects?",
        answer: "We prioritize clear, consistent communication. You'll have a dedicated project manager, regular status updates, and access to collaboration tools like Slack or Microsoft Teams. We schedule weekly check-ins and are available for ad-hoc discussions as needed."
      },
      {
        question: "What if I'm not satisfied with the work?",
        answer: "Your satisfaction is our priority. We work iteratively with regular feedback sessions to ensure alignment. If there are concerns, we address them promptly. Our milestone-based approach ensures you can review and approve work before proceeding to the next phase."
      }
    ]
  }
];

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate("/contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              FAQ
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-foreground">
              Frequently Asked{" "}
              <span className="text-primary">Questions</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our services, processes, and how we can help transform your business.
            </p>
          </motion.div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 blur-3xl rounded-full -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-secondary/20 blur-3xl rounded-full -translate-y-1/2" />
      </section>

      {/* FAQ Content */}
      <section ref={ref} className="py-16 relative">
        <div className="container mx-auto px-6 max-w-4xl">
          {faqCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-primary rounded-full" />
                {category.title}
              </h2>
              
              <Accordion type="single" collapsible className="space-y-4">
                {category.faqs.map((faq, faqIndex) => (
                  <AccordionItem
                    key={faqIndex}
                    value={`${categoryIndex}-${faqIndex}`}
                    className="border border-border/50 rounded-xl px-6 bg-card/50 backdrop-blur-sm"
                  >
                    <AccordionTrigger className="text-left hover:no-underline py-5">
                      <span className="font-medium text-foreground pr-4">
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-border/50"
          >
            <h3 className="text-2xl font-display font-bold text-foreground mb-4">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Can't find the answer you're looking for? Our team is here to help.
            </p>
            <button
              onClick={handleContactClick}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Contact Us
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQ;