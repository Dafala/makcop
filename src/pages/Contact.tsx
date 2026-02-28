import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Building2, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import makerereImage from "@/assets/uganda-meeting.jpg";

const Contact = () => {
  const contactInfo = [
    { icon: MapPin, title: "Address", content: (<>Makerere University School of Public Health<br />New Mulago Hill Road<br />P.O. Box 7072, Kampala, Uganda</>) },
    { icon: Mail, title: "Email", content: <a href="mailto:cop@musph.ac.ug" className="text-primary hover:underline">cop@musph.ac.ug</a> },
    { icon: Phone, title: "Phone", content: "+256 414 543 872" },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          <img src={makerereImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[15vw] font-bold text-muted/5 leading-none">HELLO</div>
        <div className="container-section relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Get in Touch</span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mt-3 mb-4">
              Contact
              <span className="block font-serif italic text-muted-foreground mt-1">Us</span>
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Get in touch with the CoP Secretariat for inquiries, collaboration opportunities,
              or partnership discussions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-10">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-sm font-medium text-gold uppercase tracking-widest">Secretariat</span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-3 mb-4">
                Get in <span className="font-serif italic text-muted-foreground">Touch</span>
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                The CoP is coordinated by Makerere University School of Public Health. We'd love to hear from you.
              </p>
              <div className="space-y-5">
                {contactInfo.map((item, index) => (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-foreground mb-0.5">{item.title}</h3>
                      <div className="text-sm text-muted-foreground">{item.content}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 bg-secondary rounded-xl p-6">
                <h3 className="font-bold text-sm text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <a href="https://groups.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <Users className="h-4 w-4" /> <span>Join the Google Group</span>
                    <ArrowRight className="h-3 w-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  <a href="https://musph.ac.ug" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <Building2 className="h-4 w-4" /> <span>Visit MakSPH Website</span>
                    <ArrowRight className="h-3 w-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-gold/10 rounded-3xl blur-2xl" />
                <div className="relative bg-card border rounded-2xl p-6 md:p-8">
                  <h2 className="text-lg font-bold text-foreground mb-1">Send Us a Message</h2>
                  <p className="text-sm text-muted-foreground mb-6">For collaboration inquiries, partnership requests, or general questions.</p>
                  <form className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">First Name</label>
                        <input type="text" className="w-full px-3 py-2.5 rounded-lg border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="Your first name" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">Last Name</label>
                        <input type="text" className="w-full px-3 py-2.5 rounded-lg border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="Your last name" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1.5">Email</label>
                      <input type="email" className="w-full px-3 py-2.5 rounded-lg border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="your.email@example.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1.5">Organization</label>
                      <input type="text" className="w-full px-3 py-2.5 rounded-lg border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-shadow" placeholder="Your organization" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1.5">Inquiry Type</label>
                      <select className="w-full px-3 py-2.5 rounded-lg border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-shadow">
                        <option value="">Select an option</option>
                        <option value="general">General Inquiry</option>
                        <option value="collaboration">Collaboration Request</option>
                        <option value="partnership">Partnership Discussion</option>
                        <option value="resource">Resource Contribution</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1.5">Message</label>
                      <textarea rows={4} className="w-full px-3 py-2.5 rounded-lg border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none transition-shadow" placeholder="Your message..." />
                    </div>
                    <Button type="submit" size="lg" className="w-full">
                      <Send className="h-4 w-4 mr-2" /> Send Message
                    </Button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-12 bg-accent text-accent-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[20vw] font-bold leading-none">PARTNER</div>
        </div>
        <div className="container-section relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Interested in <span className="font-serif italic text-gold">Partnership?</span>
            </h2>
            <p className="text-sm text-accent-foreground/80 mb-6 max-w-2xl mx-auto">
              We welcome partnerships with organizations committed to strengthening health data systems
              and supporting the institutionalization of routine data analysis and use in Africa.
            </p>
            <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light">
              <Mail className="h-5 w-5 mr-2" /> Discuss Partnership
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
