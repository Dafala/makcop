import { Target, Users, BookOpen, TrendingUp, Building2, Heart, Quote } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";
import partnersGroupPhoto from "@/assets/partners-group-photo.png";
import persuadeInfographic from "@/assets/persuade-story-infographic.png";
import profWanyenze from "@/assets/prof-wanyenze.jpg";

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

  const persuadeStats = [
    { value: "12", label: "Universities Engaged" },
    { value: "12", label: "Ministries of Health" },
    { value: "1,500+", label: "Health Workers Trained" },
    { value: "934", label: "Sub-national Staff Trained" },
    { value: "80+", label: "Analytical Outputs" },
    { value: "7", label: "National Strategic Plans Informed" }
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
                A sustained learning platform bringing together policymakers, health managers, academics, and partners 
                to advance the institutionalization of routine health data analysis and use in Africa.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={partnersGroupPhoto} 
                alt="PERSuADE partners group photo at regional meeting" 
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-12 bg-accent text-accent-foreground">
        <div className="container-section">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <img 
              src={profWanyenze} 
              alt="Prof. Rhoda Wanyenze" 
              className="w-24 h-24 rounded-full object-cover border-4 border-accent-foreground/20 shrink-0"
            />
            <div>
              <Quote className="h-6 w-6 text-gold mb-2 mx-auto md:mx-0" />
              <p className="text-lg italic mb-2">
                "With better data, districts can plan more efficiently, allocate medicines more accurately, 
                and design prevention campaigns that respond to local risks. This is how data improve lives."
              </p>
              <p className="text-sm text-accent-foreground/80">
                — Prof. Rhoda Wanyenze, Dean, Makerere University School of Public Health
              </p>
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
                subtitle="Building the foundation for sustained data use capacity across Africa."
              />
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  The <strong>PERSuADE (Partnership to Enhance Technical Support for Analytical Capacity and 
                  Data Use in Eastern & Southern Africa)</strong> project, funded by the Global Fund, was 
                  implemented between 2018 and 2023.
                </p>
                <p>
                  PERSuADE brought together 12 universities and 12 Ministries of Health across Eastern and 
                  Southern Africa to strengthen analytical capacity and promote the systematic use of data 
                  in national health programmes.
                </p>
                <p>
                  <strong>Makerere University School of Public Health (MakSPH)</strong>, as the prime grant 
                  recipient, hosted the regional secretariat led by Prof. Rhoda Wanyenze as Principal Investigator, 
                  with a Steering Committee chaired by Prof. David Serwadda providing strategic oversight.
                </p>
              </div>
            </div>
            <div>
              <img 
                src={persuadeInfographic} 
                alt="The PERSUADE Story - Building the Foundations for Data Use at Scale" 
                className="w-full rounded-xl shadow-lg mb-6"
              />
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {persuadeStats.map((stat) => (
                  <div key={stat.label} className="bg-secondary rounded-lg p-4 text-center">
                    <div className="text-xl font-semibold text-primary">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Uganda Implementation */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              title="PERSuADE in Uganda"
              subtitle="Demonstrating impact at district and facility levels."
              centered
            />
            <p className="text-muted-foreground mt-6 text-center mb-8">
              In Uganda, PERSuADE was implemented in <strong>Kiboga, Buikwe, Kasanda, Mukono, and Mityana 
              districts</strong>, selected by the Ministry of Health. These districts demonstrated how 
              strengthening analytical capacity at district and facility levels can translate data into 
              targeted interventions that directly benefit communities.
            </p>
            <div className="bg-card border rounded-xl p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center shrink-0">
                  <TrendingUp className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Key Achievements</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      Trained over 1,500 health staff, including 934 at sub-national level
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      Generated 80+ analytical outputs across HIV, TB, and malaria
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      Informed National Strategic Plans in seven countries
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      Piloted the Maturity Index Model in five countries
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transition Story */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeader
              title="From Project to Community"
              subtitle="Sustaining momentum beyond project timelines."
              centered
            />
            <p className="text-muted-foreground mt-6">
              The current Community of Practice and webinar series represent a transition from project-based 
              capacity building to institutionalized, system-wide learning, supported by the Global Fund. 
              Rather than ending when funding concludes, the CoP provides a sustainable platform for ongoing 
              peer exchange, knowledge sharing, and collective problem-solving.
            </p>
          </div>
        </div>
      </section>

      {/* Makerere Coordination */}
      <section className="py-16 md:py-20 bg-secondary">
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
                  <li>• Coordinating with Global Fund DHIA partners</li>
                </ul>
                <div className="mt-6 pt-6 border-t border-accent-foreground/20">
                  <div className="text-sm">
                    <strong>Contact:</strong><br />
                    New Mulago Hospital Complex<br />
                    P.O. Box 7072 Kampala, Uganda<br />
                    iwanyana@musph.ac.ug
                  </div>
                </div>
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
                health systems strengthening across the African region.
              </p>
              <p className="text-muted-foreground mt-4">
                The Community of Practice brings together Global Fund–supported Digital Health Impact Accelerator 
                partners, former PERSuADE collaborators, Ministries of Health, universities, and other innovators 
                across the continent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-16 md:py-20">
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
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border rounded-xl p-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                African health systems where routine data analysis and use is institutionalized as a standard 
                practice—mandatory, trusted, and sustainable—enabling evidence-based decision-making at all 
                levels and ultimately improving health outcomes.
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
                analysis and use across African countries—beyond projects and donor cycles.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutCoP;
