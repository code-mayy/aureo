import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Linkedin, Twitter } from "lucide-react";
import akhileshImage from "@/assets/team/akhilesh.jpg";
import adarshImage from "@/assets/team/adarsh.jpg";
import nayanImage from "@/assets/team/nayan.jpg";
import abinavImage from "@/assets/team/abinav.jpg";
import abhinmrajImage from "@/assets/team/e8c40cd2-a57b-4837-86c9-53f4b790d601.jpg";

const teamMembers = [{
  name: "AKHILESH J",
  position: "CEO & Founder",
  image: akhileshImage,
  linkedin: "https://www.linkedin.com/in/akhilesh-j-695919325"
}, {
  name: "ABIN M RAJ",
  position: "CFO & Co-Founder",
  image: abhinmrajImage,
  linkedin: "https://www.linkedin.com/in/abhinmraj"
}, {
  name: "NAYAN MOHAN MS",
  position: "COO & Co-Founder",
  image: nayanImage,
  linkedin: "https://www.linkedin.com/in/nayan-mohan-m-s-9a692736b"
}, {
  name: "ABINAV SB",
  position: "CTO & Co-Founder",
  image: abinavImage,
  linkedin: "https://www.linkedin.com/in/abhinavsb985"
}, {
  name: "ADARSH S NAIR",
  position: "CMO & Co-Founder",
  image: adarshImage,
  linkedin: "https://www.linkedin.com/in/adarsh-s-nair-0a3961367"
}];

export const TeamSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px"
  });

  return (
    <section id="team" ref={ref} className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-display text-sm uppercase tracking-[0.3em] mb-4 block">
            Our Team
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Meet Our <span className="gradient-text">TEAM</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The talented people behind our success
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="bg-card/50 border border-border/50 rounded-2xl p-6 h-full relative overflow-hidden transition-all duration-500 hover:border-border hover:bg-card/80 text-center">
                {/* Avatar */}
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-border/50 group-hover:border-primary/50 transition-colors">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                
                {/* Name */}
                <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                  {member.name}
                </h3>
                
                {/* Position */}
                <p className="text-sm text-muted-foreground mb-4">
                  {member.position}
                </p>

                {/* Social Links */}
                <div className="flex justify-center gap-3">
                  <a 
                    href={member.linkedin || "#"} 
                    target={member.linkedin ? "_blank" : undefined}
                    rel={member.linkedin ? "noopener noreferrer" : undefined}
                    className="w-8 h-8 rounded-full bg-muted/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-muted/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
