import { Target, Users, BookOpen, TrendingUp, Building2, Heart } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";
import collaborationImage from "@/assets/collaboration-team.jpg";

const AboutCoP = () => {
  const focusAreas = [
    {
      icon: Building2,
      title: "Governance",
      description: "Establishing structures and policies that mandate and support routine data analysis at all levels."
    },
    {
      icon: Users,
      title: "Leadership",
      description: "Developing leaders who champion data use and hold teams accountable for evidence-based decisions."
    },
    {
      icon: Target,
      title: "Accountability",
      description: "Creating mechanisms that link data analysis to performance monitoring and resource allocation."
    },
    {
      icon: Heart,
      title: "Culture",
      description: "Fostering an organizational culture where data use is valued and practiced as a routine norm."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
                About the Community of Practice
              </h1>
              <p className="text-lg text-muted-foreground">
                A sustained platform for peer learning and cross-country exchange, supporting African health systems 
                to institutionalize routine health data analysis and use.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={collaborationImage} 
                alt="Healthcare data analysts collaborating" 
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PERSuADE Background */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeader
                title="Our Origins: The PERSuADE Project"
                subtitle="Building the foundation for sustained data use capacity."
              />
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  The <strong>PERSuADE (Promoting Evidence-based Routine Health Data Use for Decision-making)</strong> project 
                  ran from 2018 to 2023, funded by the Global Fund to Fight AIDS, Tuberculosis and Malaria.
                </p>
                <p>
                  Working across 12 African countries, PERSuADE demonstrated that while technical skills are necessary, 
                  they are not sufficient for sustainable data use. The project's key insight was that institutionalization—
                  embedding data use in governance structures, leadership practices, and organizational culture—is essential 
                  for lasting impact.
                </p>
                <p>
                  As PERSuADE concluded, stakeholders recognized the need for a sustained mechanism to continue 
                  cross-country learning and support ongoing progress in data use institutionalization.
                </p>
              </div>
            </div>
            <div className="bg-card border rounded-xl p-8">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-gold" />
                PERSuADE Legacy
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-muted-foreground">12 African countries engaged in capacity building</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-muted-foreground">1,500+ health workers trained in data analysis</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-muted-foreground">Governance frameworks developed and tested</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-muted-foreground">Evidence base for institutionalization approaches</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transition Story */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeader
              title="From Project to Community"
              subtitle="Sustaining momentum beyond project timelines."
              centered
            />
            <p className="text-muted-foreground mt-6">
              The transition from PERSuADE to a Community of Practice model reflects a deliberate strategy to ensure 
              that the momentum, relationships, and learning generated during the project period continue to grow. 
              Rather than ending when funding concludes, the CoP provides a sustainable platform for ongoing peer 
              exchange, knowledge sharing, and collective problem-solving.
            </p>
          </div>
        </div>
      </section>

      {/* Makerere Coordination */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-accent text-accent-foreground rounded-xl p-8">
                <h3 className="font-semibold text-xl mb-4">Coordination Secretariat</h3>
                <p className="text-accent-foreground/80 mb-4">
                  Makerere University School of Public Health brings decades of experience in health systems 
                  research, capacity building, and regional collaboration.
                </p>
                <ul className="space-y-2 text-sm text-accent-foreground/80">
                  <li>• Convening quarterly regional webinars</li>
                  <li>• Curating and sharing knowledge resources</li>
                  <li>• Facilitating peer-to-peer connections</li>
                  <li>• Documenting and disseminating lessons learned</li>
                </ul>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeader
                title="Coordinated by Makerere University"
                subtitle="Building on decades of public health expertise."
              />
              <p className="text-muted-foreground mt-6">
                The Makerere University School of Public Health (MakSPH) serves as the coordinating secretariat 
                for the Community of Practice. Located in Kampala, Uganda, MakSPH has a long history of supporting 
                health systems strengthening across the African region and provides the institutional home for 
                the CoP's activities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <SectionHeader
            title="Core Focus Areas"
            subtitle="Institutionalization requires attention to multiple interconnected dimensions."
            centered
            className="mb-12"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((area) => (
              <FeatureCard
                key={area.title}
                icon={area.icon}
                title={area.title}
                description={area.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border rounded-xl p-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                African health systems where routine data analysis and use is institutionalized as a standard 
                practice, enabling evidence-based decision-making at all levels and ultimately improving health outcomes.
              </p>
            </div>
            <div className="bg-card border rounded-xl p-8">
              <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To foster a vibrant community of health data practitioners who learn from each other, share 
                proven approaches, and collectively advance the institutionalization of routine health data 
                analysis and use across African countries.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutCoP;
