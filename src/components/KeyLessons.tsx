import { Shield, Target, Users, Lightbulb, Layers, Award } from "lucide-react";

const lessons = [
  {
    icon: Shield,
    title: "Strong National Leadership",
    description: "Political commitment and governance frameworks that embed data use into everyday decision-making"
  },
  {
    icon: Target,
    title: "Clear Governance Structures",
    description: "Formalized standard operating procedures with clear roles and accountability for data ownership"
  },
  {
    icon: Users,
    title: "Data Champions",
    description: "Identified leaders at district and national levels who advocate for and model data-driven practices"
  },
  {
    icon: Lightbulb,
    title: "Continuous Capacity Building",
    description: "Ongoing training and mentorship to strengthen analytical skills where decisions are made"
  },
  {
    icon: Layers,
    title: "Integration Across Programmes",
    description: "Breaking down silos between HIV, TB, malaria, and other disease programmes for holistic insights"
  },
  {
    icon: Award,
    title: "Sustainability Beyond Projects",
    description: "Transitioning from donor-driven initiatives to system-embedded, government-owned processes"
  }
];

const KeyLessons = () => {
  return (
    <section id="lessons" className="py-20 lg:py-32 bg-background">
      <div className="container-section">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">
              Key Lessons
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
              What Institutionalization Requires
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Institutionalization is not a technical fix—it is a systemic transformation 
              involving leadership, governance, culture, and accountability. Success depends 
              on several interconnected factors.
            </p>
            
            <blockquote className="border-l-4 border-accent pl-6 py-2">
              <p className="font-display text-xl text-primary italic">
                "Institutionalization is not a technical fix, it is a governance and leadership challenge."
              </p>
              <footer className="mt-2 text-muted-foreground text-sm">
                — Dr. Victor Alegana, WHO Africa
              </footer>
            </blockquote>
          </div>

          {/* Right Column - Lessons Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {lessons.map((lesson, index) => (
              <div 
                key={lesson.title}
                className="p-6 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <lesson.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-primary mb-2 text-lg">
                  {lesson.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {lesson.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyLessons;
