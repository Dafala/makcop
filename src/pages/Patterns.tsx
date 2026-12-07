import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Download, Quote, MapPin, Layers, Workflow, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { countries } from "@/data/countries";
import ethiopiaPresenter from "@/assets/ethiopia-presenter.jpg";
import rwandaPresenter from "@/assets/rwanda-presenter.jpg";
import ugandaPresenter from "@/assets/uganda-presenter.jpg";
import zimbabwePresenter from "@/assets/zimbabwe-presenter.jpg";
import africaWebinarMap from "@/assets/africa-webinar-map.webp";

const presenterImages: Record<string, string> = {
  ethiopia: ethiopiaPresenter,
  rwanda: rwandaPresenter,
  uganda: ugandaPresenter,
  zimbabwe: zimbabwePresenter,
};

const Patterns = () => {
  const successFactors = [
    { icon: Users, title: "Strong National Leadership", description: "Leaders actively champion data use and hold teams accountable." },
    { icon: Layers, title: "Clear Governance Structures", description: "Formal policies and processes that mandate routine data analysis." },
    { icon: Target, title: "Data Champions at All Levels", description: "Dedicated individuals who advocate for data use." },
    { icon: Workflow, title: "Continuous Capacity Building", description: "Ongoing training that adapts to evolving needs." },
  ];

  const patterns = [
    { title: "Planning Cycle Integration", description: "Embedding routine data analysis into annual and quarterly planning processes.", icon: "📊" },
    { title: "Budgeting Alignment", description: "Using data insights to inform resource allocation and budget requests.", icon: "💰" },
    { title: "Supervision Frameworks", description: "Incorporating data review into supportive supervision visits.", icon: "📋" },
    { title: "Performance Monitoring", description: "Regular performance review meetings with scorecards.", icon: "📈" },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-auto opacity-30">
          <img src={africaWebinarMap} alt="" className="w-full h-auto object-contain" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[15vw] font-bold text-muted/5 leading-none">PATTERNS</div>
        <div className="container-section relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Learn From Others</span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mt-3 mb-4">
              Country Experiences
              <span className="block font-serif italic text-muted-foreground mt-1">& Patterns</span>
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Real-world examples of how countries are institutionalizing routine data analysis—with
              practical patterns you can adapt to your context.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Country Experiences */}
      <section className="py-12">
        <div className="container-section">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-8">
            <span className="text-sm font-medium text-gold uppercase tracking-widest">Case Studies</span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-3">
              What Works <span className="font-serif italic text-muted-foreground">in Practice</span>
            </h2>
          </motion.div>
          <div className="space-y-6">
            {countries.map((country, index) => (
              <motion.div key={country.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group">
                <div className="bg-card border rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500">
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-1/3 bg-gradient-to-br from-secondary to-muted/30 p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-4xl">{country.flag}</span>
                        <div>
                          <h3 className="text-xl font-bold text-foreground">{country.name}</h3>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                            <MapPin className="w-3 h-3" /> <span>East Africa</span>
                          </div>
                        </div>
                      </div>
                      {country.presenter && (
                        <div className="flex items-start gap-3 mb-6">
                          <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-br from-primary to-gold rounded-full blur opacity-30" />
                            <img src={presenterImages[country.id]} alt={country.presenter.name} className="relative w-16 h-16 rounded-full object-cover border-2 border-card" />
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-foreground">{country.presenter.name}</div>
                            <div className="text-xs text-muted-foreground leading-snug">{country.presenter.title}</div>
                          </div>
                        </div>
                      )}
                      {country.stats && (
                        <div className="grid grid-cols-2 gap-2">
                          {country.stats.map((stat) => (
                            <div key={stat.label} className="bg-card/80 backdrop-blur rounded-lg p-3 text-center">
                              <div className="text-lg font-bold text-primary">{stat.value}</div>
                              <div className="text-[10px] text-muted-foreground uppercase tracking-wide">{stat.label}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="lg:w-2/3 p-6">
                      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{country.description}</p>
                      <div className="mb-6">
                        <h4 className="text-xs font-medium text-primary uppercase tracking-widest mb-3">Key Highlights</h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {country.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-start gap-2 bg-secondary/50 rounded-lg p-3">
                              <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                              <span className="text-xs text-foreground">{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {country.quote && (
                        <div className="relative bg-accent/5 rounded-xl p-4 border-l-4 border-gold">
                          <Quote className="h-5 w-5 text-gold mb-2" />
                          <p className="text-sm font-serif italic text-muted-foreground">"{country.quote}"</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Patterns */}
      <section className="py-12 bg-secondary relative overflow-hidden">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 text-[10vw] font-bold text-muted/5 -rotate-90 origin-left">REUSABLE</div>
        <div className="container-section relative z-10">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-8">
            <span className="text-sm font-medium text-gold uppercase tracking-widest">Proven Approaches</span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-3">
              Reusable <span className="font-serif italic text-muted-foreground">Patterns</span>
            </h2>
            <p className="text-sm text-muted-foreground mt-3 max-w-2xl mx-auto">
              Key approaches for embedding routine data use into health system processes.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {patterns.map((pattern, index) => (
              <motion.div key={pattern.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group">
                <div className="bg-card border rounded-xl p-6 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <span className="text-3xl mb-3 block">{pattern.icon}</span>
                  <h3 className="text-base font-bold text-foreground mb-1">{pattern.title}</h3>
                  <p className="text-sm text-muted-foreground">{pattern.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Factors */}
      <section className="py-12">
        <div className="container-section">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-8">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">What Makes It Work</span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-3">
              Common Success <span className="font-serif italic text-muted-foreground">Factors</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {successFactors.map((factor, index) => (
              <motion.div key={factor.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <factor.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-sm text-foreground mb-1">{factor.title}</h3>
                  <p className="text-xs text-muted-foreground">{factor.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="py-12 bg-accent text-accent-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[25vw] font-bold leading-none">PDF</div>
        </div>
        <div className="container-section relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Download the <span className="font-serif italic text-gold">Bulletin</span>
            </h2>
            <p className="text-sm text-accent-foreground/80 mb-6 max-w-2xl mx-auto">
              Get the complete documentation of country experiences, key lessons, and perspectives
              from WHO Africa and the Global Fund.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light">
                <Download className="h-5 w-5 mr-2" /> Download Bulletin 2026
              </Button>
              <Button size="lg" variant="outline" className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10" asChild>
                <Link to="/publications">
                  View All Publications <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Patterns;
