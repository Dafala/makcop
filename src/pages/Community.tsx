import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Building2, GraduationCap, Globe, Mail, ArrowRight, MessageCircle, Shield, Heart, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import partnersGroupPhoto from "@/assets/partners-group-photo.png";
import webinarMeeting from "@/assets/webinar-meeting.jpg";

const Community = () => {
  const memberTypes = [
    { icon: Building2, title: "Ministries of Health", description: "National and sub-national health officials responsible for data management.", color: "maroon" },
    { icon: GraduationCap, title: "Universities & Research", description: "Academic institutions involved in health systems research.", color: "navy" },
    { icon: Users, title: "Development Partners", description: "Organizations supporting health system strengthening.", color: "gold" },
    { icon: Globe, title: "Regional Institutions", description: "Regional bodies working on health information systems.", color: "maroon" },
  ];

  const norms = [
    { icon: MessageCircle, title: "Constructive Dialogue", description: "Engage respectfully, share honestly, and focus on learning together." },
    { icon: Shield, title: "Confidentiality", description: "Respect the sensitivity of shared experiences and maintain discretion." },
    { icon: Heart, title: "Mutual Support", description: "Offer help when you can, ask for help when you need it." },
  ];

  const howItWorks = [
    { step: "01", title: "Quarterly Webinars", desc: "Regional learning sessions with presentations and discussions" },
    { step: "02", title: "Mailing List", desc: "Ongoing exchange via our Google Group" },
    { step: "03", title: "Knowledge Sharing", desc: "Curated resources and documented experiences" },
    { step: "04", title: "Peer Connections", desc: "Direct connections between practitioners" },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          <img src={partnersGroupPhoto} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[15vw] font-bold text-muted/5 leading-none">
          JOIN
        </div>

        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Be Part of It</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Join Our
              <span className="block font-serif italic text-muted-foreground mt-2">Community</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              The Health Data Analytics Community of Practice is a platform for shared learning among 
              practitioners working to institutionalize routine health data analysis and use across Africa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What is a CoP */}
      <section className="py-24">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-medium text-gold uppercase tracking-widest">Understanding CoPs</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-8">
                What is a Community
                <span className="block font-serif italic text-muted-foreground">of Practice?</span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Communities of Practice (CoPs) are groups of people who share a concern or passion for 
                  something they do, and learn how to do it better through regular interaction.
                </p>
                <p>
                  Unlike formal training, CoPs emphasize <strong className="text-foreground">peer-to-peer learning</strong> and 
                  the collective development of shared resources.
                </p>
                <p>
                  Our CoP brings together health data practitioners from across African countries who are 
                  working to move beyond project-driven data use toward truly institutionalized practices.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-gold/10 rounded-3xl blur-2xl" />
                <div className="relative bg-card border rounded-3xl p-8">
                  <h3 className="text-xl font-bold text-foreground mb-8">How the CoP Works</h3>
                  <div className="space-y-6">
                    {howItWorks.map((item, index) => (
                      <motion.div
                        key={item.step}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-light text-foreground font-bold flex items-center justify-center shrink-0">
                          {item.step}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{item.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Member Types */}
      <section className="py-24 bg-secondary">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Membership</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4">
              Who Can
              <span className="font-serif italic text-muted-foreground"> Join</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {memberTypes.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card border rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${type.color} to-${type.color}-light flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                    <type.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{type.title}</h3>
                  <p className="text-muted-foreground">{type.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-maroon to-primary" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[30vw] font-bold leading-none">JOIN</div>
        </div>
        
        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center text-primary-foreground"
          >
            <div className="w-20 h-20 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center mx-auto mb-8">
              <Mail className="h-10 w-10 text-gold" />
            </div>
            <h2 className="text-4xl font-bold mb-6">
              Join via
              <span className="font-serif italic text-gold"> Google Group</span>
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-10">
              Our primary platform for ongoing exchange is a Google Group mailing list. By joining, you'll 
              receive updates on upcoming events, access to shared resources, and the ability to connect 
              with fellow practitioners.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light" asChild>
                <a href="https://groups.google.com" target="_blank" rel="noopener noreferrer">
                  Join the Google Group
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link to="/contact">Contact Us First</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Community Norms */}
      <section className="py-24 bg-secondary">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-gold uppercase tracking-widest">Our Values</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4">
              Community
              <span className="font-serif italic text-muted-foreground"> Norms</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {norms.map((norm, index) => (
              <motion.div
                key={norm.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-card border flex items-center justify-center mx-auto mb-6">
                  <norm.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{norm.title}</h3>
                <p className="text-muted-foreground">{norm.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4">
              Voices from the
              <span className="font-serif italic text-muted-foreground"> Community</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:row-span-2"
            >
              <div className="relative h-full">
                <div className="absolute -inset-4 bg-gradient-to-br from-maroon/20 to-navy/20 rounded-3xl blur-2xl" />
                <img 
                  src={webinarMeeting} 
                  alt="Community webinar session" 
                  className="relative w-full h-full min-h-80 object-cover rounded-3xl"
                />
              </div>
            </motion.div>

            {[
              {
                quote: "The quarterly webinars have been invaluable for learning how other countries approach similar challenges. It's reassuring to know we're not alone in this work.",
                role: "Health Data Manager",
                org: "Ministry of Health, Uganda"
              },
              {
                quote: "Connecting with peers from other countries has helped us adapt successful practices to our own context. The community is generous with sharing experiences.",
                role: "M&E Specialist",
                org: "Regional Health Bureau, Ethiopia"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-card border rounded-2xl p-8 h-full">
                  <div className="text-4xl text-gold mb-4">"</div>
                  <p className="text-lg text-muted-foreground italic mb-6 leading-relaxed">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.role}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.org}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;
