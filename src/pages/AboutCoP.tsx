import { motion } from "framer-motion";
import { Target, Users, BookOpen, TrendingUp, Building2, Heart, Quote, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import partnersGroupPhoto from "@/assets/partners-group-photo.png";
import persuadeInfographic from "@/assets/persuade-story-infographic.png";
import profWanyenze from "@/assets/prof-wanyenze.jpg";
import ireneWanyana from "@/assets/irene-wanyana.jpg";

const AboutCoP = () => {
  const focusAreas = [
    {
      icon: Building2,
      title: "Governance",
      description: "Establishing structures and policies that mandate and support routine data analysis at all levels.",
      color: "maroon",
    },
    {
      icon: Users,
      title: "Leadership",
      description: "Developing leaders who champion data use and hold teams accountable for evidence-based decisions.",
      color: "navy",
    },
    {
      icon: Target,
      title: "Accountability",
      description: "Creating mechanisms that link data analysis to performance monitoring and resource allocation.",
      color: "gold",
    },
    {
      icon: Heart,
      title: "Culture",
      description: "Fostering an organizational culture where data use is valued and practiced as a routine norm.",
      color: "maroon",
    },
  ];

  const persuadeStats = [
    { value: "12", label: "Universities" },
    { value: "12", label: "Ministries" },
    { value: "1,500+", label: "Trained" },
    { value: "80+", label: "Outputs" },
  ];

  const timeline = [
    { year: "2018", title: "PERSuADE Launches", desc: "Global Fund-supported initiative begins across 12 countries" },
    { year: "2023", title: "Project Concludes", desc: "Over 1,500 health staff trained, 80+ analytical outputs produced" },
    { year: "2025", title: "CoP Established", desc: "Community of Practice launches with inaugural regional webinar" },
    { year: "Future", title: "Sustained Impact", desc: "Ongoing peer learning and knowledge sharing across Africa" },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-secondary" />
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          <img src={partnersGroupPhoto} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        
        {/* Watermark */}
        <div className="absolute -left-10 top-1/2 -translate-y-1/2 text-[15vw] font-bold text-muted/5 -rotate-90 origin-center">
          ABOUT
        </div>

        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">About Us</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Community of
              <span className="block font-serif italic text-muted-foreground mt-2">Practice</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A sustained learning platform bringing together policymakers, health managers, academics, 
              and partners to advance the institutionalization of routine health data analysis and use in Africa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-accent text-accent-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 text-[30vw] font-serif leading-none">"</div>
        </div>
        
        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8"
          >
            <div className="shrink-0">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-gold to-gold-light rounded-full blur-lg opacity-40" />
                <img 
                  src={ireneWanyana} 
                  alt="Irene Wanyana" 
                  className="relative w-32 h-32 rounded-full object-cover border-4 border-gold"
                />
              </div>
            </div>
            <div className="text-center md:text-left">
              <Quote className="h-8 w-8 text-gold mb-4 mx-auto md:mx-0" />
              <blockquote className="text-xl md:text-2xl font-serif italic leading-relaxed mb-4">
                "With better data, districts can plan more efficiently, allocate medicines more accurately, 
                and design prevention campaigns that respond to local risks. This is how data improve lives."
              </blockquote>
              <div>
                <span className="font-semibold">Prof. Rhoda Wanyenze</span>
                <span className="text-accent-foreground/70 block text-sm">Dean, Makerere University School of Public Health</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PERSuADE Origins */}
      <section className="py-24 relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[12vw] font-bold text-muted/5">
          PERSuADE
        </div>
        
        <div className="container-section relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Our Origins</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-8">
                The PERSuADE
                <span className="block font-serif italic text-muted-foreground">Project</span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  The <strong className="text-foreground">PERSuADE (Partnership to Enhance Technical Support for 
                  Analytical Capacity and Data Use in Eastern & Southern Africa)</strong> project, funded by the 
                  Global Fund, was implemented between 2018 and 2023.
                </p>
                <p>
                  PERSuADE brought together 12 universities and 12 Ministries of Health across Eastern and 
                  Southern Africa to strengthen analytical capacity and promote the systematic use of data 
                  in national health programmes.
                </p>
                <p>
                  <strong className="text-foreground">Makerere University School of Public Health (MakSPH)</strong>, 
                  as the prime grant recipient, hosted the regional secretariat led by Prof. Rhoda Wanyenze as 
                  Principal Investigator.
                </p>
              </div>

              <div className="grid grid-cols-4 gap-4 mt-10">
                {persuadeStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wide mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-maroon/10 to-navy/10 rounded-3xl blur-2xl" />
                <img 
                  src={persuadeInfographic} 
                  alt="The PERSUADE Story infographic" 
                  className="relative w-full rounded-2xl shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-secondary">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-gold uppercase tracking-widest">Our Journey</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4">
              From Project to
              <span className="font-serif italic text-muted-foreground"> Community</span>
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
              
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-20 pb-12 last:pb-0"
                >
                  <div className="absolute left-0 w-16 h-16 rounded-full bg-card border-4 border-primary flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">{item.year}</span>
                  </div>
                  <div className="bg-card border rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Uganda Implementation */}
      <section className="py-24">
        <div className="container-section">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Implementation</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4">
                PERSuADE in
                <span className="font-serif italic text-muted-foreground"> Uganda</span>
              </h2>
              <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
                Demonstrating impact at district and facility levels in Kiboga, Buikwe, Kasanda, 
                Mukono, and Mityana districts.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border rounded-3xl p-8 md:p-10"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center shrink-0">
                  <TrendingUp className="h-8 w-8 text-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Key Achievements</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      "Trained over 1,500 health staff, including 934 at sub-national level",
                      "Generated 80+ analytical outputs across HIV, TB, and malaria",
                      "Informed National Strategic Plans in seven countries",
                      "Piloted the Maturity Index Model in five countries",
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-secondary">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-gold uppercase tracking-widest">What We Focus On</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4">
              Core Focus
              <span className="font-serif italic text-muted-foreground"> Areas</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card border rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className={`w-14 h-14 rounded-xl bg-${area.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <area.icon className={`h-7 w-7 text-${area.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{area.title}</h3>
                  <p className="text-muted-foreground">{area.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24">
        <div className="container-section">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-maroon/10 to-transparent rounded-3xl blur-2xl" />
              <div className="relative bg-card border rounded-3xl p-10 h-full">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  African health systems where routine data analysis and use is institutionalized as a standard 
                  practice—mandatory, trusted, and sustainable—enabling evidence-based decision-making at all 
                  levels and ultimately improving health outcomes.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-gold/10 to-transparent rounded-3xl blur-2xl" />
              <div className="relative bg-card border rounded-3xl p-10 h-full">
                <div className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center mb-6">
                  <BookOpen className="h-8 w-8 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To foster a vibrant community of health data practitioners who learn from each other, share 
                  proven approaches, and collectively advance the institutionalization of routine health data 
                  analysis and use across African countries—beyond projects and donor cycles.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-accent text-accent-foreground">
        <div className="container-section text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Be Part of the
              <span className="font-serif italic text-gold"> Movement</span>
            </h2>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
              Join fellow practitioners in advancing the institutionalization of routine health data 
              analysis and use across Africa.
            </p>
            <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light" asChild>
              <Link to="/community">
                Join the Community
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutCoP;
