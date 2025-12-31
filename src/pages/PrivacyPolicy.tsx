import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const PrivacyPolicy = () => {
  const lastUpdated = "December 30, 2024";

  const sections = [
    {
      title: "1. Introduction",
      content: `Welcome to Aureo Technologies ("Aureo," "we," "us," or "our"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.

Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site or use our services.`
    },
    {
      title: "2. Information We Collect",
      content: `We collect information that you voluntarily provide to us when you:
      
• Fill out contact forms or request information
• Subscribe to our newsletter
• Request a quote or consultation
• Communicate with us via email, phone, or other channels
• Apply for employment opportunities

This information may include:
• Personal identifiers (name, email address, phone number)
• Company information (company name, job title, industry)
• Project details and requirements
• Communication preferences
• Any other information you choose to provide`
    },
    {
      title: "3. Automatic Information Collection",
      content: `When you visit our website, we may automatically collect certain information about your device and usage patterns, including:

• Browser type and version
• Operating system
• IP address and general location
• Pages visited and time spent on each page
• Referring website or source
• Device identifiers

We use cookies and similar tracking technologies to collect this information. You can control cookie preferences through your browser settings.`
    },
    {
      title: "4. How We Use Your Information",
      content: `We use the information we collect for various purposes, including:

• Responding to your inquiries and providing customer support
• Processing project requests and delivering our services
• Sending newsletters and marketing communications (with your consent)
• Improving our website and services
• Analyzing usage patterns and trends
• Protecting against fraudulent or unauthorized activity
• Complying with legal obligations

We will only use your personal information for the purposes for which we collected it, unless we reasonably consider that we need to use it for another reason compatible with the original purpose.`
    },
    {
      title: "5. Information Sharing and Disclosure",
      content: `We may share your information in the following circumstances:

• Service Providers: We may share information with third-party vendors who perform services on our behalf (e.g., hosting, analytics, email delivery).

• Business Transfers: In connection with a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity.

• Legal Requirements: We may disclose information if required by law, regulation, legal process, or governmental request.

• Protection of Rights: We may disclose information to protect our rights, privacy, safety, or property, or that of our users or others.

We do not sell your personal information to third parties for marketing purposes.`
    },
    {
      title: "6. Data Security",
      content: `We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:

• Encryption of data in transit and at rest
• Regular security assessments and audits
• Access controls and authentication mechanisms
• Employee training on data protection

However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.`
    },
    {
      title: "7. Data Retention",
      content: `We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected, including:

• For the duration of our business relationship
• To comply with legal, accounting, or reporting requirements
• To resolve disputes and enforce our agreements

When we no longer need your information, we will securely delete or anonymize it.`
    },
    {
      title: "8. Your Rights and Choices",
      content: `Depending on your location, you may have certain rights regarding your personal information:

• Access: Request a copy of the personal information we hold about you
• Correction: Request correction of inaccurate or incomplete information
• Deletion: Request deletion of your personal information
• Opt-out: Unsubscribe from marketing communications at any time
• Data Portability: Request your data in a structured, commonly used format
• Withdraw Consent: Withdraw consent for processing where applicable

To exercise these rights, please contact us using the information provided below.`
    },
    {
      title: "9. International Data Transfers",
      content: `If you are accessing our services from outside our primary operating region, please be aware that your information may be transferred to, stored, and processed in countries where our servers or service providers are located. These countries may have different data protection laws than your country of residence.

We take appropriate measures to ensure that your personal information remains protected in accordance with this Privacy Policy when transferred internationally.`
    },
    {
      title: "10. Children's Privacy",
      content: `Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately, and we will take steps to delete such information.`
    },
    {
      title: "11. Third-Party Links",
      content: `Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties. We encourage you to review the privacy policies of any third-party sites you visit.`
    },
    {
      title: "12. Changes to This Privacy Policy",
      content: `We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any material changes by posting the updated policy on our website with a new "Last Updated" date.

We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information.`
    },
    {
      title: "13. Contact Us",
      content: `If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:

Email: privacy@aureo.tech
Website: www.aureo.tech/contact

We will respond to your inquiry within a reasonable timeframe and work to address your concerns.`
    }
  ];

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
              Legal
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-foreground">
              Privacy <span className="text-primary">Policy</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Your privacy is important to us. This policy outlines how we collect, use, and protect your information.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Last Updated: {lastUpdated}
            </p>
          </motion.div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 blur-3xl rounded-full -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-secondary/20 blur-3xl rounded-full -translate-y-1/2" />
      </section>

      {/* Policy Content */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 md:p-12"
          >
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className={index !== sections.length - 1 ? "mb-10" : ""}
              >
                <h2 className="text-xl font-display font-bold text-foreground mb-4">
                  {section.title}
                </h2>
                <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {section.content}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Back to Home CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-12"
          >
            <a
              href="/"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
            >
              ← Back to Home
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;