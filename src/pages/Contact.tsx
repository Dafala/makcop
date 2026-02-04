import { Mail, MapPin, Phone, Send, Building2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import makerereImage from "@/assets/uganda-meeting.jpg";

const Contact = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Contact Us
              </h1>
              <p className="text-lg text-muted-foreground">
                Get in touch with the CoP Secretariat for inquiries, collaboration opportunities, 
                or partnership discussions.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={makerereImage} 
                alt="Makerere University School of Public Health meeting" 
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <SectionHeader
                title="Secretariat Contact"
                subtitle="The CoP is coordinated by Makerere University School of Public Health."
                className="mb-8"
              />
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Address</h3>
                    <p className="text-muted-foreground mt-1">
                      Makerere University School of Public Health<br />
                      New Mulago Hill Road<br />
                      P.O. Box 7072<br />
                      Kampala, Uganda
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Email</h3>
                    <a 
                      href="mailto:cop@musph.ac.ug" 
                      className="text-primary hover:underline mt-1 block"
                    >
                      cop@musph.ac.ug
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Phone</h3>
                    <p className="text-muted-foreground mt-1">+256 414 543 872</p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-10 p-6 bg-secondary rounded-xl">
                <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <a 
                    href="https://groups.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Users className="h-4 w-4" />
                    Join the Google Group
                  </a>
                  <a 
                    href="https://musph.ac.ug" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Building2 className="h-4 w-4" />
                    Visit MakSPH Website
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-card border rounded-xl p-8">
                <h2 className="text-xl font-semibold text-foreground mb-2">Send Us a Message</h2>
                <p className="text-muted-foreground mb-6">
                  For collaboration inquiries, partnership requests, or general questions.
                </p>
                
                <form className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Organization
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Your organization"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Inquiry Type
                    </label>
                    <select className="w-full px-4 py-2 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="">Select an option</option>
                      <option value="general">General Inquiry</option>
                      <option value="collaboration">Collaboration Request</option>
                      <option value="partnership">Partnership Discussion</option>
                      <option value="resource">Resource Contribution</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-2 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-16 md:py-20 bg-accent text-accent-foreground">
        <div className="container-section text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Interested in Partnership?
          </h2>
          <p className="text-accent-foreground/80 mb-6 max-w-2xl mx-auto">
            We welcome partnerships with organizations committed to strengthening health data systems 
            and supporting the institutionalization of routine data analysis and use in Africa.
          </p>
          <Button className="bg-gold text-foreground hover:bg-gold-light">
            <Mail className="h-4 w-4 mr-2" />
            Discuss Partnership
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
