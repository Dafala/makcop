import { Link } from "react-router-dom";
import { Users, Building2, GraduationCap, Globe, Mail, ArrowRight, MessageCircle, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";
import partnersGroupPhoto from "@/assets/partners-group-photo.png";
import webinarMeeting from "@/assets/webinar-meeting.jpg";

const Community = () => {
  const memberTypes = [
    {
      icon: Building2,
      title: "Ministries of Health",
      description: "National and sub-national health officials responsible for data management and use."
    },
    {
      icon: GraduationCap,
      title: "Universities & Research",
      description: "Academic institutions involved in health systems research and capacity building."
    },
    {
      icon: Users,
      title: "Development Partners",
      description: "Organizations supporting health system strengthening and data use initiatives."
    },
    {
      icon: Globe,
      title: "Regional Institutions",
      description: "Regional bodies working on health information systems and cross-country learning."
    }
  ];

  const norms = [
    {
      icon: MessageCircle,
      title: "Constructive Dialogue",
      description: "Engage respectfully, share honestly, and focus on learning together."
    },
    {
      icon: Shield,
      title: "Confidentiality",
      description: "Respect the sensitivity of shared experiences and maintain appropriate discretion."
    },
    {
      icon: Heart,
      title: "Mutual Support",
      description: "Offer help when you can, ask for help when you need it, and celebrate successes together."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Join Our Community
              </h1>
              <p className="text-lg text-muted-foreground">
                The Health Data Analytics Community of Practice is a platform for shared learning among 
                practitioners working to institutionalize routine health data analysis and use across Africa.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={partnersGroupPhoto} 
                alt="Community partners gathering" 
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What is a CoP */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                title="What is a Community of Practice?"
                subtitle="A group of people who share a common interest and learn together through regular interaction."
              />
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  Communities of Practice (CoPs) are groups of people who share a concern or passion for something 
                  they do, and learn how to do it better through regular interaction. Unlike formal training or 
                  technical assistance, CoPs emphasize peer-to-peer learning and the collective development of 
                  shared resources.
                </p>
                <p>
                  Our CoP brings together health data practitioners from across African countries who are working 
                  to move beyond project-driven or external-mandate-driven data use toward truly institutionalized 
                  practices embedded in routine health system operations.
                </p>
              </div>
            </div>
            <div className="bg-card border rounded-xl p-8">
              <h3 className="font-semibold text-foreground mb-6">How the CoP Works</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-gold text-foreground text-sm font-medium flex items-center justify-center shrink-0">1</span>
                  <div>
                    <span className="font-medium text-foreground">Quarterly Webinars</span>
                    <p className="text-sm text-muted-foreground mt-1">Regional learning sessions with presentations and discussions</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-gold text-foreground text-sm font-medium flex items-center justify-center shrink-0">2</span>
                  <div>
                    <span className="font-medium text-foreground">Mailing List</span>
                    <p className="text-sm text-muted-foreground mt-1">Ongoing exchange via our Google Group</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-gold text-foreground text-sm font-medium flex items-center justify-center shrink-0">3</span>
                  <div>
                    <span className="font-medium text-foreground">Knowledge Sharing</span>
                    <p className="text-sm text-muted-foreground mt-1">Curated resources and documented experiences</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-gold text-foreground text-sm font-medium flex items-center justify-center shrink-0">4</span>
                  <div>
                    <span className="font-medium text-foreground">Peer Connections</span>
                    <p className="text-sm text-muted-foreground mt-1">Direct connections between practitioners facing similar challenges</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Member Types */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <SectionHeader
            title="Who Can Join"
            subtitle="The CoP welcomes practitioners from diverse backgrounds who share our focus on data use institutionalization."
            centered
            className="mb-10"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {memberTypes.map((type) => (
              <FeatureCard
                key={type.title}
                icon={type.icon}
                title={type.title}
                description={type.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Join Form */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="max-w-2xl mx-auto text-center">
            <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Join via Google Group
            </h2>
            <p className="text-muted-foreground mb-6">
              Our primary platform for ongoing exchange is a Google Group mailing list. By joining, you'll 
              receive updates on upcoming events, access to shared resources, and the ability to connect 
              with fellow practitioners.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="https://groups.google.com" target="_blank" rel="noopener noreferrer">
                  Join the Google Group
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/contact">Contact Us First</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Community Norms */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <SectionHeader
            title="Community Norms"
            subtitle="Principles that guide our interactions and help us learn effectively together."
            centered
            className="mb-10"
          />
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {norms.map((norm) => (
              <FeatureCard
                key={norm.title}
                icon={norm.icon}
                title={norm.title}
                description={norm.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Placeholder */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <SectionHeader
            title="Voices from the Community"
            subtitle="Hear from practitioners who are part of our peer learning network."
            centered
            className="mb-10"
          />
          <div className="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="lg:col-span-1">
              <img 
                src={webinarMeeting} 
                alt="Community webinar session" 
                className="w-full h-full min-h-64 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card border rounded-xl p-6">
                <p className="text-muted-foreground italic mb-4">
                  "The quarterly webinars have been invaluable for learning how other countries approach 
                  similar challenges. It's reassuring to know we're not alone in this work."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Health Data Manager</span>
                    <span className="block text-sm text-muted-foreground">Ministry of Health, Uganda</span>
                  </div>
                </div>
              </div>
              <div className="bg-card border rounded-xl p-6">
                <p className="text-muted-foreground italic mb-4">
                  "Connecting with peers from other countries has helped us adapt successful practices 
                  to our own context. The community is generous with sharing experiences."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">M&E Specialist</span>
                    <span className="block text-sm text-muted-foreground">Regional Health Bureau, Ethiopia</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;
