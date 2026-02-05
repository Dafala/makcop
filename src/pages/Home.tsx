import { Link } from "react-router-dom";
import { ArrowRight, Users, BookOpen, Calendar, Globe, TrendingUp, Building2, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";
import heroImage from "@/assets/hero-africa-network.jpg";
import webinarMapImage from "@/assets/africa-webinar-map.png";
import profWanyenze from "@/assets/prof-wanyenze.jpg";

const Home = () => {
  const stats = [
    { value: "20+", label: "Countries Represented" },
    { value: "188", label: "Inaugural Webinar Participants" },
    { value: "1,500+", label: "Health Staff Trained" },
    { value: "12", label: "Partner Countries" },
  ];

  const features = [
    {
      icon: Building2,
      title: "Governance & Leadership",
      description: "Institutionalization is a governance and leadership challenge, not a technical fix.",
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
        <div className="absolute inset-0 opacity-20">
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
              Across Africa, countries have made significant investments in routine health information systems. 
              Yet a persistent challenge remains: <strong>data are still not consistently translated into action.</strong>
            </p>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-3xl">
              How do we move from data availability to data use that is routine, trusted, and sustainable—beyond projects and donor cycles?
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
      <section className="py-12 bg-gradient-to-r from-maroon/5 via-secondary to-navy/5">
        <div className="container-section">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-semibold text-maroon">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="max-w-4xl mx-auto bg-card border rounded-xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
            <div className="shrink-0">
              <img 
                src={profWanyenze} 
                alt="Prof. Rhoda Wanyenze" 
                className="w-32 h-32 rounded-full object-cover border-4 border-gold"
              />
            </div>
            <div className="flex-1">
              <Quote className="h-8 w-8 text-gold mb-4" />
              <blockquote className="text-lg md:text-xl text-foreground italic mb-4">
                "Institutionalization is not a technical fix, but a systemic transformation involving leadership, governance, culture, and accountability."
              </blockquote>
              <div className="text-sm text-muted-foreground">
                <strong className="text-foreground">Prof. Rhoda Wanyenze</strong><br />
                Dean, Makerere University School of Public Health
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-16 md:py-20 bg-navy/5">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeader
              title="The Challenge"
              subtitle="Too often, routine health data are used primarily for upward reporting rather than for planning, supervision, resource allocation, and service improvement."
              centered
            />
            <p className="text-muted-foreground mt-6">
              Where data use does occur, it is frequently driven by short-term projects or external technical assistance, 
              rather than embedded within routine government systems. Several ongoing issues make it hard to use data 
              effectively, such as having different reporting systems that don't work well together, not enough checks 
              on the data's accuracy, and a lack of skills in managing, analyzing, and presenting data—especially at 
              sub-national levels.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20">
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
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <div className="bg-card border rounded-xl overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-2/5 bg-muted/30 flex items-center justify-center p-4">
                <img 
                  src={webinarMapImage} 
                  alt="Africa map showing inaugural webinar with 188 participants across highlighted countries" 
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="flex-1 p-8 md:p-12">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="h-5 w-5 text-gold" />
                  <span className="text-sm font-medium text-gold">28 November 2025</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                  Inaugural Regional Webinar
                </h2>
                <p className="text-muted-foreground mb-6">
                  Makerere University School of Public Health hosted the inaugural webinar on the institutionalization 
                  of routine health data analytics and use in Africa, bringing together 188 participants from 20 countries. 
                  Participants represented Ministries of Health, national health programmes, universities, implementing 
                  partners, WHO, and the Global Fund.
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    188 participants
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe className="h-4 w-4" />
                    20 countries represented
                  </span>
                </div>
                <Button asChild>
                  <Link to="/events">
                    View All Events
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERSuADE Legacy */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                title="Building on PERSuADE"
                subtitle="The Community of Practice continues the momentum from a landmark regional initiative."
              />
              <p className="text-muted-foreground mt-6 mb-6">
                The PERSuADE project (2018-2023), funded by the Global Fund, brought together 12 universities and 
                12 Ministries of Health across Eastern and Southern Africa to strengthen analytical capacity and 
                promote systematic use of data in national health programmes.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-secondary rounded-lg p-4 text-center">
                  <div className="text-2xl font-semibold text-maroon">1,500+</div>
                  <div className="text-sm text-muted-foreground">Health staff trained</div>
                </div>
                <div className="bg-secondary rounded-lg p-4 text-center">
                  <div className="text-2xl font-semibold text-navy">80+</div>
                  <div className="text-sm text-muted-foreground">Analytical outputs</div>
                </div>
                <div className="bg-secondary rounded-lg p-4 text-center">
                  <div className="text-2xl font-semibold text-maroon">7</div>
                  <div className="text-sm text-muted-foreground">National Strategic Plans informed</div>
                </div>
                <div className="bg-secondary rounded-lg p-4 text-center">
                  <div className="text-2xl font-semibold text-navy">5</div>
                  <div className="text-sm text-muted-foreground">Maturity Index pilots</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-navy to-maroon text-accent-foreground rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4">What We Learned</h3>
              <p className="text-accent-foreground/90 mb-4">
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
              <Link to="/publications">View Publications</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
