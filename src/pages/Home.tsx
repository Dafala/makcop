import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Users, BookOpen, Calendar, Globe, TrendingUp, Building2, Quote, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-africa-network.jpg";
import webinarMapImage from "@/assets/africa-webinar-map.png";
import profWanyenze from "@/assets/prof-wanyenze.png";

const Home = () => {
  const stats = [
    { value: "20+", label: "Countries", accent: "maroon" },
    { value: "188", label: "Participants", accent: "navy" },
    { value: "1,500+", label: "Trained", accent: "gold" },
    { value: "12", label: "Partners", accent: "maroon" },
  ];

  const features = [
    {
      icon: Building2,
      title: "Governance",
      subtitle: "& Leadership",
      description: "Institutionalization is a governance challenge, not a technical fix.",
      color: "from-maroon to-maroon-light",
    },
    {
      icon: TrendingUp,
      title: "Routine",
      subtitle: "Analysis",
      description: "Building capacity for regular health data analysis using DHIS2.",
      color: "from-navy to-navy-light",
    },
    {
      icon: Users,
      title: "Peer",
      subtitle: "Learning",
      description: "Cross-country exchange of best practices in decision making.",
      color: "from-gold to-gold-light",
    },
    {
      icon: Globe,
      title: "Regional",
      subtitle: "Collaboration",
      description: "Connecting health systems across Africa to accelerate progress.",
      color: "from-maroon to-navy",
    },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex items-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary" />
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
            <img src={heroImage} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-transparent" />
        </div>

        {/* Large typographic watermark */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[14vw] font-serif font-bold text-muted/5 select-none leading-none">
          DATA
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-maroon/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-tl from-navy/10 to-transparent rounded-full blur-3xl" />

        <div className="container-section relative z-10 py-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-8"
              >
                <Sparkles className="w-4 h-4 text-gold" />
                <span className="text-sm font-medium text-foreground">Community of Practice</span>
              </motion.div>

              {/* Main title with mixed typography */}
              <h1 className="mb-6">
                <span className="block text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight">
                  Institutionalising
                </span>
                <span className="block text-xl md:text-2xl lg:text-3xl font-serif italic text-muted-foreground mt-1">
                  Routine Health Data
                </span>
                <span className="block text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mt-1">
                  Analysis <span className="text-primary">&</span> Use
                </span>
                <span className="block text-base md:text-lg font-medium text-muted-foreground mt-3">
                  in Africa
                </span>
              </h1>

              <p className="text-base text-muted-foreground max-w-xl mb-6 leading-relaxed">
                Across Africa, countries have made significant investments in routine health information systems. 
                Yet a persistent challenge remains: <span className="text-foreground font-medium">data are still not 
                consistently translated into action.</span>
              </p>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-maroon-light group" asChild>
                  <Link to="/community">
                    Join the Community
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="group" asChild>
                  <Link to="/knowledge-hub">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Explore Knowledge
                    <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Stats column */}
            <motion.div 
              className="lg:col-span-5"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary rounded-2xl transform group-hover:scale-105 transition-transform duration-300" />
                    <div className="relative p-6 text-center">
                      <div className={`text-2xl md:text-3xl font-bold ${
                        stat.accent === 'maroon' ? 'text-primary' : 
                        stat.accent === 'navy' ? 'text-accent' : 'text-gold'
                      }`}>
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground mt-2 font-medium uppercase tracking-wide">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 bg-accent text-accent-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 text-[25vw] font-serif leading-none">"</div>
        </div>
        
        <div className="container-section relative z-10">
          <motion.div 
            className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="shrink-0">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-gold to-gold-light rounded-full blur-lg opacity-30" />
                <img 
                  src={profWanyenze} 
                  alt="Prof. Rhoda Wanyenze" 
                  className="relative w-40 h-40 rounded-full object-cover border-4 border-gold"
                />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <Quote className="h-10 w-10 text-gold mb-6 mx-auto md:mx-0" />
              <blockquote className="text-lg md:text-xl font-serif italic leading-relaxed mb-6">
                "Institutionalization is not a technical fix, but a systemic transformation involving 
                leadership, governance, culture, and accountability."
              </blockquote>
              <div>
                <div className="font-semibold text-lg">Prof. Rhoda Wanyenze</div>
                <div className="text-accent-foreground/70">Dean, Makerere University School of Public Health</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-16 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 text-[10vw] font-bold text-muted/5 -rotate-90 origin-left">
          CHALLENGE
        </div>
        
        <div className="container-section relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">The Problem</span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-4 mb-4">
                Data <span className="font-serif italic text-muted-foreground">without</span> Action
              </h2>
              <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Too often, routine health data are used primarily for upward reporting rather than for 
                planning, supervision, resource allocation, and service improvement.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { number: "01", title: "Fragmented Systems", desc: "Different reporting systems that don't integrate well together" },
                { number: "02", title: "Quality Gaps", desc: "Insufficient checks on data accuracy and completeness" },
                { number: "03", title: "Skills Shortage", desc: "Lack of capacity in managing, analyzing, and presenting data" },
              ].map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="text-5xl font-bold text-muted/10 absolute -top-4 -left-2">{item.number}</div>
                  <div className="relative pt-8 pl-4">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-16 bg-secondary">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-gold uppercase tracking-widest">What We Do</span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-4">
              Our Focus <span className="font-serif italic text-muted-foreground">Areas</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" 
                  style={{ backgroundImage: `linear-gradient(to bottom right, hsl(var(--${feature.color.includes('maroon') ? 'maroon' : feature.color.includes('navy') ? 'navy' : 'gold'}) / 0.1), transparent)` }} 
                />
                <div className="relative bg-card border rounded-2xl p-8 h-full hover:border-primary/30 transition-colors">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {feature.title}
                    <span className="block text-sm font-serif italic text-muted-foreground">{feature.subtitle}</span>
                  </h3>
                  <p className="text-muted-foreground mt-4">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Webinar Highlight */}
      <section className="py-16">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-accent to-navy" />
            <div className="absolute inset-0 opacity-20">
              <img src={webinarMapImage} alt="" className="w-full h-full object-cover" />
            </div>
            
            <div className="relative p-8 md:p-16 text-accent-foreground">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 mb-6">
                    <Calendar className="w-4 h-4 text-gold" />
                    <span className="text-sm font-medium">28 November 2025</span>
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">
                    Inaugural Regional
                    <span className="block font-serif italic text-gold mt-1">Webinar</span>
                  </h2>
                  
                  <p className="text-base text-accent-foreground/80 mb-6">
                    Makerere University School of Public Health hosted the inaugural webinar on the 
                    institutionalization of routine health data analytics and use in Africa.
                  </p>

                  <div className="flex flex-wrap gap-6 mb-8">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-gold" />
                      <span className="font-semibold">188</span>
                      <span className="text-accent-foreground/70">participants</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-gold" />
                      <span className="font-semibold">20</span>
                      <span className="text-accent-foreground/70">countries</span>
                    </div>
                  </div>

                  <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light" asChild>
                    <Link to="/events">
                      View All Events
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>

                <div className="hidden lg:block">
                  <img 
                    src={webinarMapImage} 
                    alt="Africa map showing participating countries" 
                    className="w-full h-auto drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PERSuADE Legacy */}
      <section className="py-16 bg-secondary">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Our Foundation</span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-4 mb-4">
                Building on
                <span className="block font-serif italic text-muted-foreground">PERSuADE</span>
              </h2>
              
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                The PERSuADE project (2018-2023), funded by the Global Fund, brought together 12 universities 
                and 12 Ministries of Health across Eastern and Southern Africa to strengthen analytical 
                capacity and promote systematic use of data in national health programmes.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "1,500+", label: "Health staff trained" },
                  { value: "80+", label: "Analytical outputs" },
                  { value: "7", label: "Strategic plans informed" },
                  { value: "5", label: "Maturity pilots" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-card border rounded-xl p-4">
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-maroon/20 to-navy/20 rounded-3xl blur-2xl" />
              <div className="relative bg-gradient-to-br from-maroon to-navy rounded-3xl p-10 text-accent-foreground">
                <h3 className="text-2xl font-bold mb-6">What We Learned</h3>
                <p className="text-lg text-accent-foreground/90 mb-8 leading-relaxed">
                  PERSuADE's key insight was that while technical skills are necessary, they are not sufficient. 
                  Institutionalization—embedding data use in governance structures, leadership practices, and 
                  organizational culture—is essential for lasting impact.
                </p>
                <Button variant="outline" className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10" asChild>
                  <Link to="/about">
                    Read the Full Story
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-maroon via-primary to-maroon" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 text-[18vw] font-bold leading-none">JOIN</div>
        </div>
        
        <div className="container-section relative z-10 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Join the
              <span className="block font-serif italic text-gold mt-1">Community?</span>
            </h2>
            <p className="text-base text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Connect with health data practitioners across Africa and be part of the movement to 
              institutionalize routine health data analysis and use.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light" asChild>
                <Link to="/community">Join the Community</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link to="/publications">View Publications</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
