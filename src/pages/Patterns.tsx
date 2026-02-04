import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Download, Quote, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import { countries } from "@/data/countries";
import ethiopiaPresenter from "@/assets/ethiopia-presenter.jpg";
import rwandaPresenter from "@/assets/rwanda-presenter.jpg";
import ugandaPresenter from "@/assets/uganda-presenter.jpg";
import zimbabwePresenter from "@/assets/zimbabwe-presenter.jpg";
import africaWebinarMap from "@/assets/africa-webinar-map.png";

const presenterImages: Record<string, string> = {
  ethiopia: ethiopiaPresenter,
  rwanda: rwandaPresenter,
  uganda: ugandaPresenter,
  zimbabwe: zimbabwePresenter,
};

const Patterns = () => {
  const successFactors = [
    {
      title: "Strong National Leadership",
      description: "Leaders at all levels actively champion data use and hold teams accountable for evidence-based decisions."
    },
    {
      title: "Clear Governance Structures",
      description: "Formal policies, committees, and processes that mandate and support routine data analysis."
    },
    {
      title: "Data Champions at All Levels",
      description: "Dedicated individuals at district and national levels who advocate for data use and support their peers."
    },
    {
      title: "Continuous Capacity Building",
      description: "Ongoing training and mentorship that adapts to evolving needs—not just one-off workshops."
    },
    {
      title: "Integration Across Programmes",
      description: "Data analysis embedded across HIV, TB, malaria and other disease programmes rather than siloed."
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
      description: "Incorporating data review and real-time quality checks into supportive supervision visits."
    },
    {
      title: "Performance Monitoring",
      description: "Regular performance review meetings with scorecards and public display of metrics."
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
                Country Experiences & Patterns
              </h1>
              <p className="text-lg text-muted-foreground">
                Real-world examples of how countries are institutionalizing routine data analysis—with 
                practical patterns you can adapt to your context.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={africaWebinarMap} 
                alt="Map showing participating African countries" 
                className="w-full h-64 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Country Experiences */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <SectionHeader
            title="What Works in Practice"
            subtitle="Across diverse country contexts, these experiences highlight achievements, lessons learned, and practical initiatives that support routine data analysis and use."
            className="mb-10"
          />
          <div className="space-y-8">
            {countries.map((country) => (
              <div key={country.id} className="bg-card border rounded-xl overflow-hidden">
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-1/3 p-6 md:p-8 bg-secondary">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{country.flag}</span>
                      <h3 className="text-2xl font-semibold text-foreground">{country.name}</h3>
                    </div>
                    
                    {country.presenter && (
                      <div className="flex items-start gap-3 mb-6">
                        <img 
                          src={presenterImages[country.id]} 
                          alt={country.presenter.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                        />
                        <div>
                          <div className="font-medium text-foreground text-sm">{country.presenter.name}</div>
                          <div className="text-xs text-muted-foreground">{country.presenter.title}</div>
                        </div>
                      </div>
                    )}
                    
                    {country.stats && (
                      <div className="grid grid-cols-2 gap-3">
                        {country.stats.map((stat) => (
                          <div key={stat.label} className="bg-card rounded-lg p-3 text-center">
                            <div className="text-lg font-semibold text-primary">{stat.value}</div>
                            <div className="text-xs text-muted-foreground">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="lg:w-2/3 p-6 md:p-8">
                    <p className="text-muted-foreground mb-6">{country.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-medium text-foreground mb-3">Key Highlights</h4>
                      <ul className="space-y-2">
                        {country.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {country.quote && (
                      <div className="bg-accent/10 rounded-lg p-4 border-l-4 border-gold">
                        <Quote className="h-5 w-5 text-gold mb-2" />
                        <p className="text-sm italic text-muted-foreground">"{country.quote}"</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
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
            subtitle="When countries demonstrate leadership and commitment to data use, partners are ready to support."
            centered
            className="mb-10"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
            Download the Data Analytics Bulletin
          </h2>
          <p className="text-accent-foreground/80 mb-6 max-w-2xl mx-auto">
            Get the complete documentation of country experiences, key lessons, and perspectives from 
            WHO Africa and the Global Fund.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-gold text-foreground hover:bg-gold-light">
              <Download className="h-4 w-4 mr-2" />
              Download Bulletin 2026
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
