import { Link } from "react-router-dom";
import { ArrowRight, Users, BookOpen, Calendar, Globe, TrendingUp, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";
import heroImage from "@/assets/hero-africa-network.jpg";
import webinarImage from "@/assets/webinar-meeting.jpg";

const Home = () => {
  const stats = [
    { value: "20+", label: "Countries" },
    { value: "188", label: "Participants" },
    { value: "12", label: "Quarterly Webinars" },
    { value: "4", label: "Core Countries" },
  ];

  const features = [
    {
      icon: Building2,
      title: "Governance & Leadership",
      description: "Establishing structures that support sustained data use at all health system levels.",
    },
    {
      icon: TrendingUp,
      title: "Routine Data Analysis",
      description: "Building capacity for regular analysis of health data using DHIS2 and related tools.",
    },
    {
      icon: Users,
      title: "Peer Learning",
      description: "Cross-country exchange of experiences and best practices in data-driven decision making.",
    },
    {
      icon: Globe,
      title: "Regional Collaboration",
      description: "Connecting health systems across Africa to accelerate progress in data use.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-accent text-accent-foreground py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={heroImage} 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-section relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-6">
              Institutionalising Routine Health Data Analysis and Use in Africa
            </h1>
            <p className="text-lg md:text-xl text-accent-foreground/90 mb-4 max-w-3xl">
              While DHIS2 and other health information systems have significantly improved data availability, 
              routine data are still not consistently translated into action—especially at district and facility levels.
            </p>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-3xl">
              <strong>Institutionalization is a governance and leadership challenge, not a technical fix.</strong>
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light" asChild>
                <Link to="/community">
                  Join the Community
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10" asChild>
                <Link to="/knowledge-hub">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Explore the Knowledge Hub
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-secondary">
        <div className="container-section">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-semibold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeader
              title="The Challenge"
              subtitle="Despite significant investments in health information systems, there remains a persistent gap between data availability and data use for decision-making."
              centered
            />
            <p className="text-muted-foreground mt-6">
              Many countries have achieved high levels of data completeness and timeliness in systems like DHIS2, 
              yet routine data analysis and use—particularly at sub-national levels—remains inconsistent and often 
              driven by external projects rather than embedded in regular health system practices.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <SectionHeader
            title="Our Focus Areas"
            subtitle="Supporting health systems to embed routine data analysis into governance, planning, and accountability processes."
            centered
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Webinar Highlight */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="bg-card border rounded-xl overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-2/5">
                <img 
                  src={webinarImage} 
                  alt="Regional webinar with participants from across Africa" 
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="flex-1 p-8 md:p-12">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="h-5 w-5 text-gold" />
                  <span className="text-sm font-medium text-gold">Quarterly Webinars</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                  Join Our Regional Learning Sessions
                </h2>
                <p className="text-muted-foreground mb-6">
                  Our quarterly webinars bring together health data practitioners from across Africa to share 
                  experiences, discuss challenges, and learn from each other's successes in institutionalizing 
                  routine data analysis and use.
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    188 participants in last webinar
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe className="h-4 w-4" />
                    20 countries represented
                  </span>
                </div>
                <Button asChild>
                  <Link to="/events">
                    View Upcoming Events
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container-section text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Ready to Join the Community?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Connect with health data practitioners across Africa and be part of the movement to 
            institutionalize routine health data analysis and use.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light" asChild>
              <Link to="/community">Join the Community</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link to="/about">Learn More About the CoP</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
