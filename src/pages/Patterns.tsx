import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import CountryCard from "@/components/ui/CountryCard";
import { countries } from "@/data/countries";

const Patterns = () => {
  const successFactors = [
    {
      title: "Strong Leadership Commitment",
      description: "Leaders at all levels actively champion data use and hold teams accountable for evidence-based decisions."
    },
    {
      title: "Clear Governance Structures",
      description: "Formal policies, committees, and processes that mandate and support routine data analysis."
    },
    {
      title: "Data Champions Network",
      description: "Dedicated individuals at each level who advocate for data use and support their peers."
    },
    {
      title: "Continuous Capacity Building",
      description: "Ongoing training and mentorship that adapts to evolving needs and technologies."
    },
    {
      title: "Integration with Planning Cycles",
      description: "Data analysis embedded in regular planning, budgeting, and review processes."
    },
    {
      title: "Performance Accountability",
      description: "Clear linkages between data-driven performance and recognition or resource allocation."
    }
  ];

  const patterns = [
    {
      title: "Planning Cycle Integration",
      description: "Embedding routine data analysis into annual and quarterly planning processes at district and facility levels."
    },
    {
      title: "Budgeting Alignment",
      description: "Using data insights to inform resource allocation and budget requests."
    },
    {
      title: "Supervision Frameworks",
      description: "Incorporating data review into supportive supervision visits and follow-up."
    },
    {
      title: "Performance Monitoring",
      description: "Regular performance review meetings that use data to track progress and identify gaps."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-section">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Patterns & Use Cases
            </h1>
            <p className="text-lg text-muted-foreground">
              Real-world examples of how countries are embedding routine data analysis into health system 
              processes—with reusable patterns you can adapt to your context.
            </p>
          </div>
        </div>
      </section>

      {/* Country Experiences */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <SectionHeader
            title="Country Experiences"
            subtitle="Learn from the approaches being used in Uganda, Rwanda, Ethiopia, and Zimbabwe."
            className="mb-10"
          />
          <div className="grid md:grid-cols-2 gap-6">
            {countries.map((country) => (
              <CountryCard
                key={country.id}
                country={country.name}
                highlights={country.highlights}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Patterns */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <SectionHeader
            title="Reusable Patterns"
            subtitle="Key approaches for embedding routine data use into health system processes."
            centered
            className="mb-10"
          />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {patterns.map((pattern) => (
              <div key={pattern.title} className="bg-card border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">{pattern.title}</h3>
                <p className="text-sm text-muted-foreground">{pattern.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Factors */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <SectionHeader
            title="Common Success Factors"
            subtitle="Across countries, these factors consistently enable successful institutionalization of data use."
            centered
            className="mb-10"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {successFactors.map((factor) => (
              <div key={factor.title} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-foreground">{factor.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{factor.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="py-16 md:py-20 bg-accent text-accent-foreground">
        <div className="container-section text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Download Case Study Summaries
          </h2>
          <p className="text-accent-foreground/80 mb-6 max-w-2xl mx-auto">
            Get detailed case study summaries from each country to share with your team or use as 
            reference materials for your own institutionalization efforts.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-gold text-foreground hover:bg-gold-light">
              <Download className="h-4 w-4 mr-2" />
              Download All Case Studies
            </Button>
            <Button variant="outline" className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10" asChild>
              <Link to="/publications">
                View All Publications
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Patterns;
