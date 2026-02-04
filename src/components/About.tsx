import { Database, Users, TrendingUp, Globe } from "lucide-react";

const features = [
  {
    icon: Database,
    title: "Data Systems",
    description: "Strengthening national health information systems through platforms like DHIS2"
  },
  {
    icon: Users,
    title: "Capacity Building",
    description: "Training health staff at all levels to analyze and use data effectively"
  },
  {
    icon: TrendingUp,
    title: "Evidence-Based Decisions",
    description: "Translating routine data into actionable insights for health programs"
  },
  {
    icon: Globe,
    title: "Regional Collaboration",
    description: "Cross-country learning through the Community of Practice"
  }
];

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container-section">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">
            Introduction
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            From Data to Decisions
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Across Africa, countries have made significant investments in routine health information systems. 
            Yet a persistent challenge remains: data are still not consistently translated into action. 
            The Data Analytics Community of Practice aims to change this narrative.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="card-elevated p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-accent/10 flex items-center justify-center">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quote Block */}
        <div className="bg-gradient-warm rounded-2xl p-8 md:p-12 border border-accent/10">
          <blockquote className="max-w-3xl mx-auto text-center">
            <p className="font-display text-xl md:text-2xl text-primary italic leading-relaxed mb-6">
              "How do we move from data availability to data use that is routine, trusted, 
              and sustainable—beyond projects and donor cycles?"
            </p>
            <footer className="text-muted-foreground">
              <span className="font-semibold text-accent">Community of Practice</span>
              <span className="mx-2">·</span>
              <span>Central Question</span>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default About;
